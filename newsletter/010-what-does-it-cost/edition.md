---
number: 10
title: What does it cost? The unit is the successful outcome, not the token
date: 2027-01-06
slug: what-does-it-cost
draft: true
description: The unit is the cost per successful outcome, not the token. Model choice, context, caching, tool exposure and agent budgets, each measured against the thing that could have got worse.
---

*The AI business case, part 3 of 3: getting the cost down*

I used Opus a lot. And every time I burned through my credits before the week was over.

So I started using Haiku for specific tasks, like writing documentation. Then I started to investigate what else it could be used for, and I started using OpenRouter.

That solved my problem, up to a point. I stopped hitting my week limit that early. But it also let me start doing work in parallel, with several agents and several sessions. With several sessions the trick is not to have tasks touch the same content or files, so you avoid conflicts. Architectural patterns like vertical slices and Clean Architecture help. All that parallel work burned more credits again. In the end I got a lot more work done within the same credits as before.

Same credits, a lot more work. That is this whole edition in small. The last two were about deciding what should do the work, and whether that pays. This one is about the invoice. AI earned its place in production, the business case gave it a number to stay under, and now somebody has to keep it there. That number is the break-even unit cost from last time.

This one is mostly for the people who build and run it. If you decide and don't build, sections 1 to 3 and the fair question near the end are yours. Sections 4 to 8 each open with their point in plain words. You can take that and leave the detail to your engineers.

The obvious answer to a high invoice is cheaper tokens. Tokens are the pieces of text a model reads and writes, and they are the unit you are billed in. Cheaper ones can help, but that is rarely the whole answer. A three-cent model call that regularly triggers a second call and a specialist correcting the result is more expensive than a seven-cent call that is right the first time.

Agents show the same thing. An agent is a model that plans and takes steps on its own, using tools. It can run on a cheap model and still spend heavily on retrieval, tools, retries and orchestration. Retrieval is looking up documents or data to give to the model. Some of the work should also leave the model completely once the intent is understood.

So the unit is the successful outcome, not the token. On the AI Fit Test flowchart that is the first line of the list that applies throughout the process: count cost per successful outcome. Model routing, context optimisation and caching are on that list too. They are sections 2, 4 and 5 here. Written out, the unit looks like this:

![Card: The unit is the successful outcome, not the token. Cost per successful outcome is model inference plus retrieval plus tools plus retries plus verification plus human correction plus allocated infrastructure, divided by the number of successful business outcomes.](01-cost-per-successful-outcome.png)

Inference is the model doing its work, so the first line is what you pay the model provider. The denominator matters most. Say success was defined as "ticket resolved within the agreed service level without reopening". Then an optimisation shouldn't quietly redefine it as "the model produced an answer".

Which turns the engineering question into this one: how little expensive intelligence, context, repeated work and agentic behaviour do you need to produce that outcome?

## 1. A cheaper call can be a more expensive workflow

Token counts, model calls and cache-hit rates are useful diagnostics, but they aren't the objective. A cache-hit rate is how often a stored result could be reused.

Take two implementations of the same support task. I made the figures up, to show the shape:

![Card: The more expensive inference produces the cheaper workflow. Two implementations of the same support task, cost per task. Implementation A: cheap model 3 cents, retry 3 cents, retrieval and tools 1 cent, human correction 12 cents, total 19 cents. Implementation B: larger model 7 cents, retrieval and tools 1 cent, human correction 2 cents, total 10 cents. The figures are made up, to show the shape.](02-cheaper-call-dearer-workflow.png)

B pays more for the model and less for everything after it. Quality stays in the comparison, though. If B produces more high-severity errors, being cheaper doesn't make it acceptable.

Take a baseline per task class, with the economics and the outcome side by side: success rate, high-severity error rate, model, tokens in and out, retrieval and tool activity, retries and escalations, latency, human correction and the end-to-end cost. Then change one material thing, or one set of things that depend on each other, and run it again.

The baseline also shows you where to look. A model that spends its tokens calculating totals, sorting records or validating dates is asking to be replaced by code. An agent that carries 30 tool definitions and uses two has a capability problem, and a cheaper model won't fix it. When most of the work is offline enrichment, batch pricing probably matters more than prompt tuning.

## 2. Use the cheapest intelligence that passes the task

The wrong default is the strongest available model everywhere, because it did best in the demo. That is the so-called frontier model. Nobody has the notary check the shopping list.

Which brings me back to my Opus habit. What I moved to Haiku was documentation, and mainly changes that had to happen in multiple places or projects and didn't need a lot of thinking. If you go looking for more, this is the kind of work that is probably worth trying on a small model:

- writing and updating documentation
- commit messages, changelogs and release notes
- summarising logs, long threads and meeting notes
- classifying and routing tickets or messages
- pulling fields out of free text
- renaming, reformatting and other mechanical edits
- boilerplate and test scaffolding
- finding where something lives in a codebase

Those are examples. Your own work decides, which is what the benchmark further down is for.

Where the task classes are stable, static routing can be enough:

```text
classification / extraction -> small model
standard summarisation      -> small or mid-tier
complex synthesis           -> larger model
hard planning or reasoning  -> reasoning-capable model
```

Those assignments are examples too. Benchmark the candidate models against representative work, with the same quality, latency, severe-error and cost requirements, and do it per task class. One agent can contain cheap extraction, moderate synthesis and unusually expensive planning inside a single workflow the user sees as one thing. Keep the benchmark set versioned as well. Then the next model generation gets judged against the same acceptance criteria. Otherwise it likely gets adopted on a vendor benchmark and a handful of nice examples.

A cascade tries the cheap path first and only escalates when an external check fails:

![Card: The cascade: try the cheap path first, and escalate when an outside check fails. A smaller model answers first, and a validator checks the result. If it passes, use the result. If it fails, go to a larger model or a human. A validator can be a schema, a deterministic business rule, a compiler or test suite, a source-presence check or a human. A validator can't be the model's own confidence.](03-cascade.png)

A validator is any check outside the model that says pass or fail. A schema is a description of what valid output looks like. The model doesn't get to mark its own homework 😉

Cascades pay off when enough work exits cheaply. If most requests escalate anyway, you are paying for two attempts. You should have started with the model that solves the workload.

You don't have to do the sorting by hand, and you don't always have to build the routing yourself. That is what model routers are for. A model router balances tasks over the appropriate model automagically, based on the task it needs to perform: the big model gets the work that needs it, and the small one gets the rest.

I used OpenRouter. You send `openrouter/auto` as the model, and its Auto Router picks one for each prompt. There are more options, and which one fits depends mostly on where your models already run:

- OpenRouter's Auto Router
- the model router in Microsoft Foundry
- Intelligent Prompt Routing in Amazon Bedrock
- auto routing in LiteLLM, if you would rather host the proxy yourself

Take the Foundry one as an example: it picks a model per request. It has a Balanced, a Cost and a Quality mode, and you can limit it to a subset of models. Microsoft's own guidance is to evaluate it against your current model on your own prompts before you move production traffic to it.

It isn't free either. Microsoft bills a routing fee per million input tokens on top of the usage of whichever model was selected, so the fee goes into the comparison. Measure the selected model, the cost per success, retries, latency, serious failures and the share of traffic that still goes to the expensive models. Then compare all of that with a simpler static strategy.

A custom router might still be the right call: when routing depends on modality, risk class, a latency SLA, context size, provider constraints or tool capabilities. Either way a router is one more production component to maintain, whether you build it or rent it.

## 3. Pay for it the way you use it

How you pay for the model deserves the same look as which model you pick. Stable demand raises the choice between paying per token and committing to capacity. In Microsoft Foundry that is the difference between a Standard deployment and Provisioned Throughput Units: with Standard you pay for what you use, and with Provisioned Throughput Units you reserve capacity up front. Those are billed per hour on the capacity you deploy, whether or not it is handling requests, with a discount in exchange for a one-month or one-year reservation.

The metric that decides it is utilisation. Reserved capacity that sits idle raises your cost per successful outcome. Measure the shape of the traffic before you commit to anything. Is demand sustained or bursty? How much higher is your busiest moment than a normal one? That is the peak-to-average ratio. What are the latency requirements, and what does the growth forecast say?

Running open-weight models on your own hardware is the far end of that same choice. Open-weight models are the ones you can download and run yourself. I tried that earlier this year, on my laptop, with Qwen models. One of them was Qwen3.5-0.8B. The number at the end is the size, here 0.8 billion parameters, and a bigger model needs more memory and more computing power.

That one made the frame so hot I almost couldn't touch it anymore. I discovered the hard way that it was the strongest one my laptop could handle. So I moved the models to my NAS, which was better suited for them. The NAS ran that same model without problems, so I started testing how large I could go on it, and ended up using Qwen3.5-9B, which ran very well. I also used Qwen2.5-Coder 7B and Qwen3-Coder 30B-A3B for specific coding tasks. I tested Qwen3-Coder-Next on my NAS as well, but it didn't run smoothly. It required more resources than my NAS could give it.

I still do it. I use the Qwen models when I am working from home, since I didn't make them available from the internet.

On anything bigger than a laptop, utilisation decides everything. I wrote about that separately in [GPU costs on Kubernetes: sharing is a reliability decision](https://jeffops.com/posts/2026/gpu-costs-kubernetes-sharing/). The cost comes mostly from idle time, so check whether tokens or GPUs dominate your bill before you invest in either.

## 4. Make every token earn its place

Everything you send to a model costs money, and so does everything it writes back. The aim is to send less and ask for less without making the result worse.

What you send is called the context. It is everything the model gets to read for one request: the instructions, the conversation so far, documents and the results of tools. The goal is the smallest sufficient context, which is something else than the smallest context. A long context with the necessary evidence in it can be cheaper than a short one that causes errors and retries.

Long-running agents pile up history, tool payloads and intermediate work nobody needs anymore. Keep what the next step needs: the current objective, the open decisions, the constraints, the exact IDs and values, the active errors and a reference to anything that can be reopened. Compress the rest. Watch what the summary does, though. If it turns an exact error code into "the previous step had an issue", you saved tokens and lost the information the next step needs.

Retrieval works the same way: the better it is, the less you have to send. Filter on tenant, permission, product, time or source before the semantic search where you can. A tenant is the customer or organisational unit. Then combine lexical retrieval, which matches the words themselves, with vector retrieval, which matches on meaning. Rerank the results, which means sorting them again on relevance. Then deduplicate and compress, so only the relevant evidence is sent. Better retrieval shrinks the context, and sometimes that is what makes a smaller model good enough.

Vector retrieval works on an index. In it, every piece of text is stored as a long row of numbers, and an embedding model is what turns text into those numbers. On a large vector-search estate that index has economics of its own.

Azure AI Search supports scalar and binary quantisation, which stores each number with less precision. For embedding models that allow it, it also supports truncating dimensions, which stores fewer numbers per piece of text. Both trade storage and memory against relevance. Rescoring can partly win that back: it is a second and more precise pass over the best candidates. Test it on your own queries.

The same goes for what tools hand back. Don't return a 300-field API payload when the model needs five fields, or 20,000 lines of test log when three failures matter. Filter, aggregate and paginate, and keep a reference to the full artefact for when somebody needs to inspect it.

Then the other half of the bill, which is what the model generates. Output tokens are the expensive side of the price list. A reasoning model produces thinking tokens before it answers, and those are billed as output even though you never get to see them. Set the reasoning effort per task class. That is the setting for how much thinking the model may do. Don't leave it on the highest setting everywhere.

Cap the output length where the consumer only needs a field or a verdict, and ask for the answer without the essay. The same model at a lower reasoning setting is a different candidate, with its own quality and its own cost. It goes into the benchmark like any other.

Where the consumer is a machine, ask for output a machine can verify. Azure OpenAI's structured outputs constrain a compatible response to the JSON Schema you supply. That is a formal description of which fields the answer must have and what type each one is. It removes a whole class of parsing failures, repair retries and post-processing compared with loosely asking for JSON. It doesn't make the content true… a perfectly valid JSON object can still hold the wrong customer ID.

It is most useful at a system boundary. There the model translates ambiguous language into a typed request, meaning named fields with fixed types. Deterministic code validates and executes it, and the model only comes back when something needs interpreting again. That also gives you a much clearer place to test permissions, ranges and business rules than free-form model text flowing straight into tools.

Projects such as Caveman attack the same waste from the outside. It is an open-source tool that started by making the model answer tersely. It now also compresses the logs, tool output and files an agent reads before they are sent. Its published savings come from its own benchmark. Treat them as workload-specific, and compare total workflow cost and quality against a baseline that is already concise.

## 5. Repeat less work

A lot of AI work is the same work done twice, and you shouldn't pay for it the second time. After making every useful call smaller, ask whether the call has to happen again at all.

Prompt caching reuses a stable prefix: when the start of your prompt is the same on every call, the provider can keep it ready, so it isn't processed in full again. Put the stable shared content in front of the variable request data wherever that makes sense. Trim it first, though, because caching something you didn't need to send is still a waste.

On Azure OpenAI the newer model families add cache keys and explicit breakpoints. Those give you control over what gets cached and up to where. From the GPT-5.6 family onwards a cache write can be charged as well. The commercial details will probably move again, so check them for the model you actually run.

Answer caching is where you store the whole answer and hand it out again. It is riskier, because it is a correctness and security design before it is a cost optimisation. An exact cache is only appropriate when the effective input, the authorisation, the source version and the freshness all match. A semantic cache reuses an answer for a request that is worded differently but looks similar. "Looks similar" is precisely where a stale, wrong or unsafe answer gets served to somebody it was never meant for.

Azure API Management offers it as a policy, with embeddings and an external cache. Microsoft's own documentation warns that a similarity match can surface a response that is incorrect, outdated or unsafe for the current request.

Define the tenant and user boundaries, the model and prompt versions, the similarity threshold, freshness and invalidation. The similarity threshold is how alike two questions must be to count as the same. Embeddings, retrieval candidates, reranking results and stable tool responses can be cached too, when the source changes and the permissions are well understood.

For every cache, write four things down: scope, freshness, invalidation and economics. Scope is who may share an entry. Freshness is how old it may be. Invalidation is which change makes it unusable. Economics is whether the cache infrastructure and lookups are really cheaper than recomputing at the hit rate you observe. Public FAQs are probably good candidates. The current security state, or somebody's personal HR answer, usually isn't.

Don't buy interactive latency for offline work either. Bulk classification, enrichment, extraction and evaluation can usually wait. At the time of writing, Microsoft documents Azure OpenAI Global Batch with a 24-hour target turnaround at 50 per cent less cost than Global Standard. The percentage will probably change, but the latency class is likely to stay part of the price. Duplicate concurrent work can be coalesced as well, meaning run once and shared. That works when authorisation and freshness allow one result to serve several consumers.

Batch processing is one of the things on this list I have used myself. I used it for the large-scale refactoring over multiple projects that I mentioned two editions ago, when I implemented CQRS and when I refactored from controller-based APIs to minimal APIs. I have also used it for dependency upgrades, code reviews, documentation generation, security audits and test generation.

## 6. Show the model less at once

An agent can be connected to hundreds of tools, and every tool description it is shown costs tokens. Show it only what the task at hand needs. A capability that is available to the application doesn't have to be described to the model on every turn.

Skills are task-specific instructions, scripts and resources that load when they are relevant. A spreadsheet skill or a security-review procedure shouldn't be permanent context for unrelated work. Loading every skill into every prompt costs the same as before, however neatly the folders are organised.

I haven't seen that overhead myself yet. I think that's mainly because I'm selective about which skills I use.

The Model Context Protocol, MCP for short, is an open standard for connecting models to tools and data. It separates callable tools, retrievable resources and reusable prompts. A client can discover and fetch them selectively, so it doesn't have to load everything into every request. That means MCP isn't expensive in itself. What it costs depends on the host.

How many tool schemas does it expose? Those are the descriptions that tell the model what a tool does and which input it takes. How verbose are they? How big do the results get, how many turns does it take, and how often does a call fail?

For a request to schedule a meeting there is little reason to put the firewall, CRM and infrastructure-provisioning schemas in front of the model in the same turn. Expose the relevant subset, discover the rest on demand, and keep the schemas short and unambiguous.

Cloudflare published the extreme example on 20 February 2026. Their API has more than 2,500 endpoints, the separate operations you can call. Where you would expect thousands of model tools they expose two: `search()` and `execute()`. By their own measurement that takes roughly 1,000 tokens, against about 1.17 million for the conventional representation with full schemas.

That is Cloudflare measuring Cloudflare's API, so the number is theirs. The idea travels, though: discover and compose only the part of the surface the task needs, and let the runtime paginate, join and filter so the model only sees the result.

It comes at a price, though: generated code needs a sandbox, which is an isolated place to run it. It needs scoped credentials and controlled egress, which limits what it can reach on the network. It also needs execution limits and an audit trail. Saving schema tokens is a bad trade if the alternative is arbitrary code with broad production access. Tool search, secure execution and MCP servers all cost something to run as well, and all of it belongs in the cost per success.

## 7. Take deterministic work out of the model, and budget the rest

Some work has one right answer, like adding up a column. Ordinary code does that cheaper and more reliably than a model. For the work that does stay with an agent, set a limit on what one run may cost.

Keep probabilistic inference, which is a model's best guess, for work that benefits from interpretation. Arithmetic, sorting, date calculations, joins, deduplication, validation and access checks belong in code, SQL, workflows or rules. Here is how that looks:

```text
model interprets intent
-> code executes the deterministic operation
-> model explains the result if needed
```

Deterministic validators can check schemas, IDs, totals, ranges, dates, permissions and whether the thing compiles, before any model output is accepted. When one field fails validation, repair that field with the minimum of context and leave the rest of the workflow alone. Only retry failures that can improve with repetition or escalation, too. A permission error or missing data needs a different branch.

Agents need budgets. Translate the unit economics from the business case into hard technical bounds. A turn is one round of the model thinking and acting. Something like this:

![Card: Hard bounds for one agent run: the unit economics from the business case, translated into limits. Maximum model turns: 8. Maximum frontier-model calls: 2. Maximum tool calls: 12. Maximum elapsed time: 45 seconds. Maximum estimated run cost: 25 cents. A safe way out when the budget is spent: return a bounded partial result, ask for the missing information, queue the work, fall back to something deterministic, or hand it to a human. These are example values.](04-agent-budget.png)

The values come from your use case, so don't copy mine. The right-hand side matters as much as the left: a hard budget also needs a safe way out.

Detect loops too: the same tool call repeated, a plan that doesn't change, a validation that keeps failing, retrieval that adds no evidence. In those cases another identical turn probably won't help. The moment a procedure turns out to be stable, save it as a script, a query or a workflow. Otherwise you are paying the agent to rediscover it on every run. That is the premise of the AI Fit Test again. AI figures it out once, and something cheaper runs it from then on.

Routers, caches, provider adapters, gateways, quotas, fallback policies and telemetry are all optimisation middleware. Those are components that sit between your application and the model. They centralise control, and they add their own latency, infrastructure and availability dependencies.

One platform rule to go with this: centralise what has to be consistent everywhere, such as authentication, quotas, approved providers and standard telemetry. Keep the quality decisions with the workload. Whether a legal-document workflow may fall back to a smaller model, or a security agent may reuse a cached answer, is a decision for that use case and its acceptance criteria. A quota is a cap on how much may be used. It limits spend, which is useful, but it does nothing for the cost per successful outcome.

## 8. Never measure a saving without its counter-metric

A saving only counts when the result stayed as good. For everything you measure to see whether it got cheaper, also measure the thing that could have got worse. Treat every optimisation as an experiment until the measurements show that it improved the business result.

Telemetry is the measurements a system reports about itself, and a trace is the record of one request from start to finish. Trace, where you can, the model and deployment, input, cached and output tokens, retrieval volume, tool calls, retries and escalations, latency, the cost of model, tools and allocated infrastructure, the validation result, human review and correction, and the final business outcome.

Useful metrics on top of that are cost per request, cost per successful outcome, tokens per success, cache-hit rate, the share of expensive-model calls, retries and tool calls per successful task, correction time, serious-error rate, and p50 and p95 latency. Those last two are the response time of the typical request and the time that 95 per cent of requests stay under.

Then pair every optimisation metric with a counter-metric:

![Card: Every saving, and the thing that could have got worse. Seven changes, each with its primary metric and its counter-metric. Smaller model: inference cost, against quality and correction. Shorter context: input tokens, against missing evidence and retries. Semantic cache: cache-hit rate, against stale or incorrect reuse. Tool filtering: tool-context tokens, against discovery failure. Agent budget: cost per run, against incomplete tasks and escalation. Provisioned capacity: capacity unit cost, against utilisation. Batch: unit inference cost, against turnaround time.](05-counter-metrics.png)

If a local metric and the business outcome disagree, the business outcome wins.

The loop itself is nothing special:

```text
baseline
-> change one material optimisation
-> measure cost + quality + outcome
-> retain / revert / adjust
-> continue monitoring
```

Some changes are coupled and have to be judged together, such as a retrieval improvement that makes a smaller model possible. What matters is that you can still tell which change did what. Managed routing is a good example: a router that sends most requests to cheaper models is interesting, and it still has to be compared with a direct-model baseline on representative traffic.

Tag the telemetry with enough business context to attribute shared spend to a tenant, a product, a workflow, a task and a successful outcome. Keep those identifiers stable when the architecture changes, for example from direct model calls to a router or from synchronous execution to batch.

The FinOps Foundation, which works on managing cloud spend, makes the same point in its guidance on AI: allocate the spend before you right-size it, which means before you start trimming capacity to fit. And measure the use case, not the token. Otherwise you can't compare before and after anymore, and all you have left is the invoice.

I went deeper into the measuring side in [AI observability is four problems wearing one name](https://jeffops.com/posts/2026/ai-observability-four-problems/), including why cost per completed task beats cost per call once agents are involved.

Measure the human work as well. A trace that shows every token and nothing of the specialist time needed to make the output usable makes the cheap path look better than it is. Observability isn't free either, and it carries privacy and security obligations. Don't keep every prompt, response and tool payload because it might be useful one day. Apply access controls, retention, redaction and sampling that fit the workload, and include observability in the allocation.

## Fair question: prices keep dropping, so why not just wait?

Because the tokens aren't the expensive part. The price is dropping, that part is true. Axios reported in October 2026 on Ramp's index of what businesses actually pay OpenAI and Anthropic:

![Card: The price nearly halved and the bill didn't move. Ramp's token price index was down 48 per cent from its late-February peak of 1.22 dollars per million tokens, while business spending on tokens was flat for two months and usage kept rising. Gartner, 25 March 2026: agentic models need 5 to 30 times more tokens per task than a standard chatbot. Gartner, 17 August 2026: a more than fivefold rise in inference cost per agentic workflow through 2028. Sources: Axios, 22 October 2026, reporting Ramp's index of what businesses pay OpenAI and Anthropic, and Gartner press releases.](06-price-down-bill-flat.png)

I recognise that from my own credits. Once the work got cheaper, I started running more of it.

The bottom row of the card is Gartner on where the difference goes. Those two are an estimate and a forecast, so take them as that. They do seem to point the same way as Ramp's numbers.

The retries, the review and the specialist who corrects the output don't get cheaper when the price list does. Neither does an agent that takes eleven turns to do what a query does in one.

## Optimise the architecture, not the invoice

The same question applies to everything in this edition. Did the change reduce the cost per successful business outcome while keeping the required quality, latency, security and reliability?

Sometimes the answer is the opposite of what the invoice suggests: a larger model is the optimisation when it removes retries and correction. More context is cheaper when it prevents an expensive failure. Human review is worth its cost when it catches failures that cost more than the review takes.

It also doesn't stay optimised: models, prices, workloads and requirements change. A workflow that needs a model today might become deterministic once the process settles, and a small model that fails today might pass after its next generation.

The goal is the least expensive production architecture that keeps delivering the outcome you already decided was worth paying for. The cheapest model, the highest cache-hit rate, the fewest tokens and the strictest budget are only ways to get there.

That closes the series: first decide what should do the work, then prove that it pays, and start tuning after that.

A tool to enhance, not to replace. And not one to pay frontier prices for when a query would do.
