---
tags: [testing, dotnet, sql-server, ef-core, xunit, playwright, performance]
slug: faster-integration-tests-migrate-the-test-database-once
date: 2028-10-24
description: A full test run of a .NET product took about 21 minutes, and almost none of that was the tests. Every test class built its own SQL Server database from 103 migrations. Migrating one template and restoring it per class, then raising the parallelism, brought the whole run under 3 minutes and the browser suite from 9 minutes to about 3.5. With the code.
---

# A 21-minute test run down to under 3, by migrating the test database once

This week a full test run of JeffOps Time took about 21 minutes for the .NET suites and another 9 for the browser tests. Long enough that you stop running it after every change, which is exactly when a test suite stops doing its job.

So I asked Claude Code, the assistant I build Time with, to make it faster. Before it changed a line, it measured where the time went. And the answer was not the tests.

This one is for anyone running integration tests against a real SQL Server database, one database per test class, with EF Core migrations creating the schema. If that is your setup, the numbers below are probably your numbers too, and the code below is probably most of what you need.

Here is the line the whole thing hangs on: **the tests were not slow. Building their databases was.**

## Where the 21 minutes went

Time's integration tests do it the honest way. Every test class gets a database of its own, row-level security on, migrated from scratch, seeded with a demo organisation. No mocks for the data layer, no shared state between classes, nothing one test can leave behind for another. I would not give that up.

But the arithmetic is unkind. There are 211 test classes in the application tests and 50 in the API tests, each of those with a web host of its own. Each of those created a database and ran all 103 migrations against it, then seeded it. That is roughly 260 times the same schema, built step by step, on one LocalDB instance.

And the projects ran one at a time, each capped at four test classes at once with `--max-threads 4`, because LocalDB timed out when more databases were being migrated together. That cap was a workaround from an earlier session, a flag that had to be remembered on every run, and nobody had gone back to it.

The browser tests had their own version of the same problem. They run one spec at a time against one shared demo organisation, which is safe and slow: 142 tests, about 9 minutes.

| Suite | Time |
|---|---|
| Application tests (789) | 880 s |
| API tests (142) | 361 s |
| Browser tests (142, Playwright) | about 9 min |

Measured on a 20-thread developer machine with LocalDB.

## Migrate once, restore many

The fix keeps every test class on a database of its own. It just stops building that database the slow way.

1. **Build a template once.** Create a database, run the migrations into it, back it up.
2. **Restore it per test class.** `RESTORE DATABASE` under the class's own name, with the data and log files moved to new paths.
3. **Run the usual start-up anyway.** EF Core's `MigrateAsync` now finds nothing to apply, and the per-class seeding still happens with each class's own fake clock. So nothing about what a test sees has changed.

That is the whole idea. The rest of this section is the code, because the idea is easy and the details are where it goes wrong.

### What a test class did before

Every application test class shares an `SdFixture`, an xunit class fixture. Its start-up names a fresh database, `sd_test_` plus a new GUID, builds the product's own services against it with fakes for the clock, the mail and every outside service, and then lets the product's own initialiser do the rest:

```csharp
public async ValueTask InitializeAsync()
{
    ConnectionString = new SqlConnectionStringBuilder(server) { InitialCatalog = _database }.ConnectionString;
    // ... the product's services, with a fake clock, fake mail and fake outside services
    Services = services.BuildServiceProvider();
    await DatabaseInitializer.InitializeAsync(Services);   // MigrateAsync, then the statutory rule packs
    Demo = await DemoTenantSeeder.SeedAsync(Services, Guid.NewGuid(), new DateOnly(2026, 9, 1));
}
```

`DatabaseInitializer` is the same code the product runs when it starts: `MigrateAsync`, then the statutory rule packs, seeded with whatever clock the services were given. The demo seeder adds an organisation with people, projects and history. `DisposeAsync` drops the database again. The API tests do the same through a `WebApplicationFactory`, where the API's own start-up migrates and seeds.

That design is right. The only waste in it is that `MigrateAsync` starts from an empty database every time.

### One line in each fixture

So the fixture gets one line, before the services are built:

```csharp
await TemplateDatabase.CreateAsync(ConnectionString, _database);
```

By the time `DatabaseInitializer` runs, the database already exists with every migration applied, and EF Core's `__EFMigrationsHistory` table came along in the restore. So `MigrateAsync` reads the history, finds nothing pending and returns. Seeding is untouched.

The API tests' factory gets the same line in its `InitializeAsync`, which xunit runs before the factory starts the host:

```csharp
public virtual async ValueTask InitializeAsync() =>
    await SD.Application.Tests.TemplateDatabase.CreateAsync(ConnectionString, _database);
```

But one factory in the API tests overrides that method, and it needed `await base.InitializeAsync()` added. Without it, those tests would have gone on migrating, correct and slow, and nothing would ever have failed to tell anyone. If your fixtures have subclasses, check every override.

The class lives in the application test project and is linked into the API test project rather than copied, so there is one of it:

```xml
<Compile Include="..\SD.Application.Tests\TemplateDatabase.cs" Link="TemplateDatabase.cs" />
```

**Why the template holds the schema and nothing else.** It is tempting to put the demo organisation in the template too and skip the seeding as well. That would have been wrong. Each test class seeds with its own fake clock and its own fake services, and some of what gets seeded depends on them. The schema is the one thing every class builds identically, so the schema is all the template holds. Put in the template exactly what every test would have built the same way, and nothing a test might see differently.

### Restoring a copy

`CreateAsync` is one parameterised statement against `master`:

```csharp
cmd.CommandText = $"RESTORE DATABASE [{database}] FROM DISK = @backup " +
    "WITH MOVE @dataLogical TO @data, MOVE @logLogical TO @log, RECOVERY";
cmd.Parameters.AddWithValue("@backup", template.Backup);
cmd.Parameters.AddWithValue("@dataLogical", template.DataLogical);
cmd.Parameters.AddWithValue("@logLogical", template.LogLogical);
cmd.Parameters.AddWithValue("@data", Path.Combine(template.DataPath, $"{database}.mdf"));
cmd.Parameters.AddWithValue("@log", Path.Combine(template.DataPath, $"{database}_log.ldf"));
```

Three details in there matter more than they look.

* **`MOVE` is not optional.** A backup remembers the paths of the files it was taken from. Restore it without `MOVE` and SQL Server tries to put the copy in the template's own files, which are in use. Every copy gets files named after itself.
* **The logical file names are read, not typed.** `MOVE` takes the logical names stored in the backup, and those are whatever the database was called when it was created. Renaming a database with `ALTER DATABASE ... MODIFY NAME` does not rename them. Time's template is built under a temporary name and renamed afterwards (more on that below), so its logical files are still called `sd_test_template_f0456a49b268_building` and `..._building_log`. The code reads them from `sys.master_files` once and keeps them.
* **The data path comes from the server.** `SERVERPROPERTY('InstanceDefaultDataPath')` says where this server keeps its files, and both the backup and every copy go there. It is the server's path, not the test process's, so the same code works against a SQL Server on another machine. The tests already took the server from an environment variable, and that still works.

### Building the template, once per build

**When is a template stale?** When the schema could have changed. Time's migrations live in the infrastructure assembly, so the template is named after a short hash of that assembly's module version id:

```csharp
private static string Key => Convert.ToHexString(SHA256.HashData(
    typeof(SdDbContext).Assembly.ManifestModule.ModuleVersionId.ToByteArray()))[..12].ToLowerInvariant();

private static string TemplateName => $"sd_test_template_{Key}";
```

Builds are deterministic, so an unchanged assembly keeps its id, and the template survives from one run to the next. Change anything in the infrastructure project and the next run builds a new one, once.

That is deliberately cautious. A code change that touches no migration still rebuilds the template. One extra migration run per change is a fair price for never testing against an old schema. And it answers the obvious objection: the migrations are still tested. Every template build runs all 103 of them against an empty database, and a broken one fails every test class that needs a database.

The build itself, in order:

1. Drop `sd_test_template_<key>_building` if a crashed run left one behind.
2. Migrate a fresh database under that `_building` name, with the product's own `SdDbContext`, its row-level security interceptor and its migrations history table. So the template is exactly what the product's own start-up would have built.
3. Call `SqlConnection.ClearAllPools()`, so no pooled connection from the migration still holds the database open.
4. `BACKUP DATABASE ... TO DISK = N'<the data path>\<template>.bak' WITH INIT, COPY_ONLY`.
5. `SET SINGLE_USER WITH ROLLBACK IMMEDIATE`, rename it to its real name with `MODIFY NAME`, then `SET MULTI_USER`.
6. Drop the templates of other builds that are more than two days old, and their backup files.

`WITH INIT` is the line I would most want you to copy. Without it, `BACKUP` adds a new backup set to the end of an existing file, and `RESTORE` without a `FILE =` option reads the first set in the file. Back up a rebuilt template to an old file name and every test then restores the old schema, without a word. Here the file name changes with every build, so it should never happen, but `INIT` makes it impossible rather than unlikely. `COPY_ONLY` is good manners: the backup is never treated as part of a backup plan, so it never becomes the base of a differential backup.

### Two processes, one template

`dotnet test --solution` starts the API tests and the application tests at the same moment, and both want the template. An application lock on the server settles it:

```sql
EXEC sp_getapplock @Resource = N'sd_test_template_f0456a49b268', @LockMode = N'Exclusive',
     @LockOwner = N'Session', @LockTimeout = 600000
```

One process builds, the other waits, then finds the template there and only restores. The lock belongs to the connection, so a process that dies mid-build releases it as its connection closes, and the next one in line sees no template and builds it.

And inside one process a `SemaphoreSlim` does the same job for the eight test classes that start at once, and the template's details are cached after the first look. So only the first class in each process even asks the server about it.

### Crashes and old templates

**A half-built template.** Because the template is migrated under its `_building` name, backed up, and only then renamed, a template that exists always has its backup. A run that crashes halfway leaves a `_building` database that the next build drops, never a broken template that looks finished.

**Old templates.** Dropped when a new one is built, but only once they are older than two days. Several checkouts of the same repository can run tests on one machine, each with its own template, and an aggressive cleanup would have them deleting each other's.

And an escape hatch, because you will want one the day something looks odd: `SD_TEST_NO_TEMPLATE=1` makes `CreateAsync` return before doing anything, so every database is migrated from scratch, as before.

### What one database costs now

I timed it afterwards, one small test class on its own on an idle machine, three runs each way:

| | One test class, start to finish | Making its database |
|---|---|---|
| Migrating from scratch | about 10 s | about 5 s of migrations |
| Restoring the template | about 4 s | 0.12 s |

SQL Server's own error log has the restore itself: 706 pages in five thousandths of a second. An empty schema is small. Five seconds of migrating is small too, until you multiply it by 261 classes, which is over twenty minutes of work. A cap of four spreads that work out but does not shrink it. With the template and the same cap of four, the two suites saved about fourteen minutes between them, far more than twenty minutes divided by four. So under load each migration was slower still.

## Then raise the parallelism

With setup cheap, the four-class cap was the next limit. It moved out of a flag people had to remember and into `xunit.runner.json` in both integration test projects, at eight:

```json
{
  "maxParallelThreads": 8
}
```

Easy to miss: the file has to reach the output folder, or the runner never sees it and quietly uses its default. Both test projects copy it:

```xml
<Content Include="xunit.runner.json" CopyToOutputDirectory="PreserveNewest" />
```

Eight is not a magic number. It is what this machine and LocalDB handled comfortably once the migrations were out of the way. Measure yours.

| Suite | Before | Template, 4 at a time | Template, 8 at a time |
|---|---|---|---|
| Application tests | 880 s | 200 s | 136 s |
| API tests | 361 s | 194 s | 152 s |

Most of the gain is the template. The parallelism is the second half, and it only became safe because of the first.

Then the last step was free. `dotnet test --solution` runs the test projects side by side, so the whole solution, 1,165 tests in four projects, now finishes in about **163 seconds** with no flags at all. From about 21 minutes.

## The browser tests: give every shard its own world

Playwright splits a suite with `--shard=1/3`, but sharding alone does nothing for a suite that shares one demo organisation. Three shards writing to one database is three times the trouble, not a third of the time.

So each shard gets a complete setup of its own:

* its own API on its own port, against its own database, dropped and re-seeded on start
* its own Vite dev server on its own port
* its own mail folder for the e-mails tests read links and codes from
* its own results folder

But most of that was already there. The Playwright configuration took its ports and its database from the environment, so two checkouts could run their suites side by side. It starts the API with `Sd:ResetDatabase` on, which drops and seeds the database on start. And it names the mail folder after the API port, so a shard gets its own folder for free. A small Node script builds the API once and then only sets those variables per shard:

```js
const env = {
  ...process.env,
  SD_E2E_API_PORT: String(base + shard),
  SD_E2E_WEB_PORT: String(base + 100 + shard),
  SD_E2E_SQL: withDatabase(server, `sd_e2e_shard${shard}`),
  SD_E2E_NO_BUILD: '1',
};
const child = spawn('npx', ['playwright', 'test', `--shard=${shard}/${shards}`,
  '--reporter=line', `--output=${output}`, ...rest], { env, shell: true });
```

`SD_E2E_NO_BUILD` adds `--no-build` to the `dotnet run` that starts each shard's API, so three shards never build the same output at the same moment. Three shards brought the browser suite from about 9 minutes to about **3.5** (178 to 208 seconds across the runs).

## What going parallel found

This is the part I find most useful, and it is not about speed at all. Running things at the same time exposed four problems that had been there all along.

**A test bug that only shows under load.** One passkey test failed now and then, never alone. Its helpers built a fresh sign-in token for every request, each with `auth_time` set to the current second. Time keys its server-side session on the sign-in session and the sign-in time, deliberately, so a real new sign-in starts a new session. So whenever two requests in that test crossed a second boundary, the second one landed in a brand new session that had never done the step-up the test had just proven. Under load more requests cross a second. The product was right, the test was not: one sign-in now has one sign-in time.

Parallelism did not break that test. It found it.

**Leftover servers on Windows.** One shard failed without printing a single line. Its ports were taken by an API and a Vite server from an earlier run that had been cut off: on Windows the shell Playwright starts a server from can go away while the server stays. The script now refuses to start when its ports are in use, says which process holds them, and stops anything still listening on them when the shards finish.

**Playwright empties its own output folder.** The first version wrote each shard's log into that shard's results folder, and Playwright cleared the folder on start. The logs now sit next to the folders, not in them.

**Timing under load.** With three APIs, three browsers and one LocalDB busy at once, a spec sometimes misses a timeout. A different one each run, and each passes alone. So the parallel run retries a failed spec once, and Playwright reports it as **flaky**, never as passed. That keeps the signal honest without making every run a coin toss. The one-at-a-time run is still there, unchanged, as the reference.

Two failures are still open, and neither is caused by any of this. One browser spec about undo fails on the main branch too, and one archive test failed in one of five full runs without telling me why. Both are written down, and neither is hidden behind a retry.

## If your suite looks like this one

* **Measure first.** Count your databases and your migrations before touching a test. The slow part is very rarely the part you suspect.
* **Keep the isolation, drop the rebuild.** One database per test class is worth keeping. Building it from migrations every time is not.
* **Put only the schema in the template.** Anything a test might seed differently stays in the test.
* **Name the template after what can change it**, and let it outlive the run.
* **Restore with `MOVE`, read the logical names, back up `WITH INIT`.** Each one is a silent failure waiting for the day it matters.
* **Check every override of your fixture's start-up.** A subclass that skips the base still passes, just slowly.
* **Raise parallelism only after setup is cheap**, and pick the number by measuring, not by counting cores. Put it in the repository, not in a flag.
* **Give every shard of an end-to-end suite its own everything**, from the database to the mail folder.
* **Treat what parallel runs find as bugs**, not as reasons to turn the parallelism back down.

Faster tests are a tool to enhance the feedback you already had, not to replace the run that tells you the truth.

It just stops being a run you put off until lunch.
