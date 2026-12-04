---
number: 8
title: What should do the work? The business case belongs to the problem, not to the technology
date: 2026-12-09
slug: what-should-do-the-work
draft: true
cover: cover.jpg
cover_alt: What should do the work? The business case belongs to the problem, not the technology. A brass balance scale labelled The problem, with icons for a person, a checklist, a workflow and code on one pan, and icons for models and AI on the other.
description: Most AI business cases only ask whether the model can do the task. This edition works through the seven questions of the AI Fit Test, from a measured baseline to a definition of what works that is written down before the pilot starts.
---

*The AI business case, part 1 of 3: what should do the work*

In my previous edition I gave you the AI Fit Test, and its extended version: seven questions that start at the problem and end at what should do the work. I ended it by saying that those steps give you a direction, and that they don't yet tell you whether it is worth the money. I still stand behind all of it. But before you can work out what something is worth, you have to know what you would be paying for. On a flowchart every one of those questions is a single box, while in a real project every one of them is work. What does a baseline look like? How do you compare a rule set with a model fairly? When has a pilot proven anything? I gave you the boxes and skipped that part. This edition takes the route as far as knowing what should do the work. It follows the seven questions in order, and ends with proving the answer. That is also where the first of the flowchart's two short lists comes in, the one that applies throughout the process.

This one is for whoever gets asked to sign off on an AI project, and for the engineer who has to build what got signed off. The next two editions stay with you. This one decides what should do the work. The second checks whether that pays, and the third gets the cost down for whatever AI is left.

Here is the line this whole edition hangs on: the business case belongs to the problem, not to the technology.

That is not just my hobby horse. RAND interviewed 65 experienced data scientists and engineers about why AI projects fail. They found five root causes. The first one was that stakeholders misunderstand, or miscommunicate, what problem needs to be solved. That report came out on 13 August 2024, before most of today's agent projects existed, and it still seems to apply.

## Two questions that keep getting squashed into one

Most AI business cases answer a single question, which is whether the model can do the task. Usually it can, at least in the demo, and that is exactly why the question is worth so little. There are two better ones hiding behind it:

![Card: Two questions that keep getting squashed into one. Most AI business cases only ask whether the model can do the task. Question one: what should execute the business task in production? A person, rules, a statistical model, a language model, or a mix of them. Question two: can AI make that solution cheaper to build and maintain? That covers analysing, designing, building, testing, documenting and maintaining it. The answers don't have to match: a plain deterministic workflow can have no model anywhere near production and still have a strong AI business case, when AI made it cheaper to build.](01-two-questions.png)

Production is the live environment, where the real work happens. A deterministic workflow follows fixed rules and gives the same result every time. Keep the two questions apart, because a "no" on the first can go together with a "yes" on the second.

## Question 1: a complaint isn't a baseline

"People spend too much time on this" is a complaint. So is "this process is manual", and so is "users hate our search". None of them is a business case yet, because you can't test any of them afterwards. For that you need a baseline: the measured starting point you compare everything against.

Take the support tickets from the previous edition again. This time the organisation wants to automate the triage. Triage is reading an incoming ticket and deciding where it goes. I made these numbers up, and it is worth being explicit about that. What matters is that they exist:

![Card: What a baseline looks like, for ticket triage at a support organisation, per month. Volume: 8,000 tickets per month. Effort: 12 minutes average triage time. Quality: 18 per cent need rework. Service level: 7 per cent miss the triage SLA. Total: 1,600 labour hours per month. The figures are made up, to show the shape.](02-triage-baseline.png)

The SLA is the agreed time within which a ticket has to be triaged. Now you have got volume, effort, quality and a service level, and every design that comes later can be held against them. Depending on the problem, a useful baseline also covers growth, handling time, operating cost, errors and rework, backlog, cycle time, the impact on customers or revenue, and what a failure does.

Frequency alone will fool you, in both directions: a task you do ten times a year can justify serious investment if one failure stops a factory. A five-second task you do all day long might still not be worth a new platform, an integration and somebody to support it.

Data readiness belongs in the baseline too, and "the data exists" is nowhere near enough. The data has to be authoritative, complete and current enough. You have to be allowed to use it for this. It also has to be there at the moment the work happens, inside the security boundary it must stay in. An assistant doesn't fix two contradicting policy documents by answering more fluently.

Then the test that does most of the work here: if this problem could be solved tomorrow without AI, would the improvement still be worth paying for? If the answer is no, AI was probably never going to create the business case.

## Still question 1: time saved isn't money saved

Shave three minutes off triage across 8,000 tickets and you release 400 hours a month. That is a fact about capacity. It only becomes a saving if something happens with those hours. If the same people simply have a bit more air, capacity was released. That is worth something, but it isn't cash.

Which is why the calculation everybody loves can be mathematically correct and economically wrong. You know the one:

```text
minutes saved x employees x hourly salary = annual saving
```

For choosing an architecture you only need the shape of the value, and five categories normally cover it:

- Capacity is less human effort for the same workload.
- Quality is fewer errors, less rework, fewer transfers and fewer inconsistent decisions.
- Speed is a shorter cycle time, where elapsed time affects another outcome.
- Revenue or service is more valuable work done with the capacity you have.
- Risk is a lower probability or consequence of failure, measured conservatively.

Whichever of those is the point decides what the design has to protect. At this stage you only want to know whether there is enough plausible value to justify investigating a solution at all. The real money, and who gets to bank it, is the next edition's job.

## Question 2: remove the problem before you automate it

The current process is just what happened. Nobody ever decided it was a requirement. Before you automate a step, check what you can do without it. Can you stop doing it? Can you remove an approval or a hand-off, simplify the policy or fix the source data? You could also expose authoritative information through an API or a search layer, eliminate duplicate work, or redesign the workflow. An API is a way for systems to ask each other for data.

Back to triage: engineers read free text and work out product, entitlement, region, severity and service from it. Entitlement is what the customer has a right to under their contract. An AI classifier sounds reasonable here. That is a model that sorts each ticket into a category, and the input is unstructured, which means free text with no fixed fields. But it is only unstructured because nobody asked for the details.

If the requester knows which service is affected, collect it. If entitlement is already known from the authenticated session, look it up. If the destination team follows from a service identifier in a configuration system, query that system and leave the prose alone. Anything else is paying somebody to decipher handwriting on a form that could have had a tick box.

What is left over is a smaller problem. Maybe most tickets can be routed on explicit metadata, the fields that come with the ticket, and only an ambiguous tail needs anything clever.

Policy works the same way. An agent is a model that plans and takes steps on its own, using tools. It can find its way through twelve historical approval branches, and a workflow engine can encode all twelve. But if six of them disappear because the organisation finally agrees on one policy, that is permanent. It shrinks both the problem and the maintenance that comes with it.

One rule worth keeping from this section: you don't infer what you can retrieve. Product state, entitlement, configuration, ownership, financial thresholds… they live in source systems, the systems where that data is officially kept. A prompt, which is the instruction you give the model, is the wrong place to go looking for them. So is a model's memory.

Simplifying costs something as well: some policies are expensive to renegotiate, and some legacy systems won't hand over better data this year, so redesign won't always win. It should still be considered. The existing workflow shouldn't win only because it was there first.

## Questions 3 and 4: pick the simplest thing that meets the requirement

Once the unnecessary part is gone, the options compete on equal terms.

### The options

Human judgement fits when volume is low, expertise dominates, or safe automation costs more than the problem is worth. Better search or pre-filled data can still help there without automating the decision. Deterministic automation means rules, workflows, APIs, SQL and ordinary code. It is strong when the logic is known, the input is structured and you can test the outcome explicitly.

Statistical or machine-learning models do classification, forecasting, anomaly detection and scoring. They are for patterns you can't write down as rules but can learn from representative data. A probabilistic answer has to be acceptable, and somebody has to watch for drift. Drift is the model getting worse as the real world moves away from the data it learned from. The retraining effort and the explainability requirements are part of the decision too.

Runtime generative AI is a language model that is called while the work is being done. It earns its place when the work really depends on interpreting unstructured content, synthesising across sources or choosing tools on the fly, and encoding all of that by hand would cost more. Hybrid means every kind of case goes to the cheapest thing that can handle it.

Neither direction is a law: hundreds of brittle rules that change every month can cost more to build and maintain than a model that copes with variation naturally. A frontier model is one of the strongest and most expensive models available. Calling one for every transaction is rather hard to defend when five explicit rules give you the same result, cheaper, and the same way every time. "Rules are cheaper" is exactly as lazy as "AI is better" 😉

Take a ticket that mentions a regional configuration change, missing tax fields and dashboards that look perfectly normal. It needs several clues read together, plus the current configuration, before anybody knows where it belongs. That is a real job for a model. A ticket with a service identifier in it needs none of that.

### What decides between them

Next to that, three things decide it: authority, change and a fair comparison.

The first is authority, because a system that advises is a very different thing from a system that acts. Suggesting a support queue is one thing. Changing a customer's entitlement or touching production infrastructure is another. Somebody has to own the exceptions and be able to overrule the outcome.

The second is change: stable policy favours explicit logic. Knowledge that changes every week is better retrieved from an authoritative source at runtime than baked into code, prompts or model behaviour.

The third is a fair comparison: don't let the deterministic design fail for not reaching perfect automation while the AI design passes for producing a plausible first answer. Every route gets the same cases, the same quality bar, the same review burden and the same consequence of failure.

For the ticket example, that means asking every candidate architecture to route the same representative set of requests. You then compare more than the classification quality. You also compare the effort to maintain the rules, to refresh a model, to review the ambiguous outputs and to handle the exceptions. This is where an option that looked more sophisticated can turn out to be the simpler one to operate. It is also where a fashionable AI option can turn out to be unnecessary.

### Then the product

Only after that comes the product: whether you buy, configure or build follows from the requirement. Check what you already pay for while you are there. A capability sitting unused in a licence you already own is a different business case from one you have to build.

The AI strategy guidance in Microsoft's Cloud Adoption Framework follows the same order, for what it is worth: start with the business problem and the expected outcome, and only then narrow the technology choice.

## Question 5: AI can build the solution without being the solution

Suppose the analysis says most tickets should be routed by plain rules. AI just lost the production job, but it can still win the engineering one. That is question five of the test, where AI figures it out once. In the previous edition that took a few sentences. In a project it is a pipeline:

```text
historical tickets
   -> AI-assisted analysis
   -> candidate rules, code and tests
   -> engineering review
   -> validated deterministic router
   -> production transactions
```

The model still reads the historical cases and proposes the rules. Here it also drafts the SQL or the PowerShell, generates tests and finds the edge cases you forgot. Engineers and deterministic tests validate what comes out. Then the model goes home, and production runs on ordinary code.

I have worked that way myself on large-scale refactoring over multiple projects. I did it when I implemented CQRS, and when I refactored from controller-based APIs to minimal APIs. It saved me a lot of time, and because of that I had time to do benchmarking, to see what the actual difference in performance was. Working that way moves the AI spend from every single transaction to the build, and to each change after it. At high volumes that is quite a different invoice.

Last time I said that built once also means checked once. Here is what that check consists of: taking AI out of runtime only moves the validation into engineering, and conventional software applies a flawed generated rule as faithfully as a good one. It still needs a named owner, review, representative and boundary tests, regression tests, a security review where that is relevant, and change control. Regression tests check that a change didn't break what already worked.

Be honest about the saving itself too. I just told you it saved me a lot of time, and I gave you nothing to back that up. The best-known measurement points the other way.

In July 2025 METR published a randomised controlled trial. That is the kind of study where chance decides who works with the tool and who doesn't. The developers worked on real tasks in their own repositories, some with AI tools and some without:

![Card: The people doing the work couldn't feel the difference. In a randomised controlled trial by METR, published in July 2025, 16 experienced open-source developers did 246 real tasks in their own repositories, some with AI tools and some without. Measured: 19 per cent longer with AI tools than without. Estimated by the developers afterwards: 20 per cent faster. The trial used early-2025 tools on mature codebases the developers knew very well, and METR does not claim its developers or repositories represent most software work.](03-metr-felt-vs-measured.png)

It is one study, and a small one. METR says itself that it doesn't claim its developers or repositories represent most software work, so this doesn't prove AI slows engineering down. Look at the gap between the two numbers, though. That is why the build-time saving goes into the baseline and gets measured like everything else.

Oh, and… ask the question for every option on the list, the human one included. Can AI materially reduce the time or cost of analysing, designing, building, testing, documenting or maintaining this?

## Questions 6 and 7: put the expensive intelligence only where it earns its keep

When runtime AI has earned a place, it hasn't earned every transaction. That is question seven, and the previous edition showed the split for the tickets. For any workload it looks something like this:

```text
known structured case      -> deterministic automation
pattern-based case         -> statistical model
ambiguous long-tail case   -> generative AI
high-risk or unresolved    -> human
```

It has to come from your own workload, measured, so segment it from evidence. Which cases are resolved from structured truth? Which need statistical prediction, and which really need unstructured interpretation? Can you recognise a high-risk or uncertain case before anything acts on it?

I am not giving you percentages, because there aren't any worth having. There is no target percentage of AI work either. Routing has a cost of its own too, so hybrid doesn't win automatically.

Be precise about the human as well. "Plan human oversight" is one line on the flowchart. But "human in the loop" covers (at least) four different designs:

![Card: One phrase, four different designs. "Human in the loop" can mean four different cost models, and four different answers to who is allowed to do what. One: a person does the task, and automation helps at most. Two: automation prepares and a person decides, so every case passes a human. Three: automation acts and people review a sample, so most cases go unreviewed. Four: people handle the exceptions only, and the rest runs on its own.](04-human-in-the-loop.png)

Review has to work in practice too. If validating a recommendation properly means repeating the original investigation, the review eats the productivity benefit. A reviewer who can't realistically catch the dangerous error adds cost without adding control.

Agents deserve the same suspicion: a prototype looks impressive because the agent plans, searches, calls tools and recovers from uncertainty. The business question is whether that autonomy completes more tasks, and enough more to pay for the extra steps, permissions, monitoring and ways to fail. If a fixed workflow does the job reliably, the agent is overhead. If the sequence really depends on changing context and a dynamic choice of tools, the flexibility is what makes it work. In that case it might be worth every cent.

Gartner made a prediction about that on 25 June 2025. It expects more than 40 per cent of agentic AI projects, the ones built around agents, to be cancelled by the end of 2027. The reasons it gave are escalating costs, unclear business value or inadequate risk controls. In the same release its analyst said that many use cases positioned as agentic today don't require an agentic implementation. That is a forecast, so treat it as one. But it is a forecast about exactly this question.

## After the questions: decide what "works" means before the demo decides it for you

A persuasive demo is the illusion of competence with a slide deck. It tells you very little about how the thing behaves on your own work.

Test representative work: the ordinary cases, the ambiguous ones, the incomplete ones, the important exceptions and the ones where a mistake really hurts. Historical data gives you the baseline. Synthetic cases, which are made-up examples, exercise the rare conditions. You can also run in shadow, where the new solution handles the same work as the live process but its output isn't used. That tests real traffic without handing over anything consequential yet.

Say 1,000 representative cases come back like this:

![Card: 1,000 representative cases, read two ways. 720 were correct without intervention. 190 were useful with correction. 70 were wrong. 20 were wrong with high severity. What the seller says: 91 per cent useful. What you should ask for: 9 per cent wrong, including 2 per cent seriously wrong. The figures are made up.](05-one-test-two-headlines.png)

Both headlines are true, and they are the same test. Whoever is selling will say the first, and whoever has to live with it should ask for the second. Then ask whether those twenty failures are visible and reversible. A poor draft that is caught before sending is a very different thing from an incorrect automatic payment.

Measure more than average accuracy: completion without intervention, correction and review effort, unresolved cases, failures that are easy to detect against failures that are hard to detect, high-severity failures, latency and end-to-end task completion. Latency is how long an answer takes.

Count the whole path, review included. Say the task takes ten minutes today. An AI path that runs in 30 seconds but needs three minutes of review, and regularly another five of correction, didn't save nine and a half minutes.

Then compare with what you already have. 92 per cent successful completion sounds strong until it turns out the people doing the job today manage 98. Then again, 85 per cent might still be a good deal when the remaining 15 can be routed safely and the current process is slow, expensive and inconsistent.

Write the conditions down before the pilot starts, while nobody is in love with it yet. On the flowchart that is the line about setting evaluation and stop criteria before you build. Written out it looks like this:

```text
successful completion   >= use-case threshold
high-severity errors    <= risk threshold
human review            <= tolerable review effort
unresolved cases        <= fallback capacity
latency                 <= service requirement
```

I can't give you the numbers. They come from your process, and from what a failure does there.

The evaluation guidance in Microsoft's Foundry documentation supports the same approach. Foundry is Microsoft's platform for building AI applications. You evaluate models and agents against test data before deployment, and you keep evaluating in production. NIST, the US standards institute, goes further in its AI Risk Management Framework: it treats trustworthiness and risk as concerns for the whole lifecycle, which a one-time gate can't cover.

Which makes the pilot answer a harder question than "can we make this work?". It has to show whether the evidence meets the conditions under which the architecture deserves investment.

## Fair question: isn't this an awful lot of homework?

Sometimes, yes. But a small experiment doesn't need all of it.

Scale the rigour with what is at stake: what it costs, how long you are tied to it, and what a failure does. A two-week experiment on internal documents needs the first part and the last: a baseline, and a definition of "works" that was written down before anybody started. It fits on half a page. Something that touches customers, money or production needs all of it.

Call an experiment an experiment as well. The trouble rarely starts with the try-out itself. The moment a two-week try-out quietly becomes the production design, it has skipped every question it was too small to answer.

For the big ones you do the whole thing, and you might still end up using AI anyway. But then you know where it goes, how much of it you need, what "works" means and what would make you pull the plug. That is what makes it a business case.

## The business case chooses the architecture

By the time somebody asks for funding, "can AI do this?" should be one of the least interesting questions left.

What comes out might be a deterministic workflow built with a lot of AI help, people doing the work with AI preparing it, or runtime AI on most of the eligible cases. It can also be "stop", because meaningful review ate the saving, too many cases fell back to humans, or something simpler performed just as well. When that happens, the business case did its job.

What you don't know yet is whether the design that survived all of this earns back what it costs. That is the question I left open last time as well, and now there is a design to ask it about. It is also what the rest of the flowchart's two lists are for. More on that in the next edition!

A tool to enhance, not to replace. Even when the thing it enhances is the engineer who builds the boring solution.
