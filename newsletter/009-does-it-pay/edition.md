---
number: 9
title: Does it pay? A saved minute is not a saving until somebody banks it
date: 2026-12-23
slug: does-it-pay
draft: true
cover: cover.jpg
cover_alt: When does AI pay back? Find the break-even conditions. Four gauges around a centre marked Break-even: adoption and quality must exceed it, review time and cost per outcome must stay below it.
description: A saved minute only becomes a saving when somebody banks it. How to cost the whole system, show how the value gets captured, and ask for break-even conditions instead of one ROI figure.
---

*The AI business case, part 2 of 3: does it pay*

Two editions ago I gave you a one-line model for deciding whether a task is worth pointing AI at:

Value = frequency × (time saved − risk × cost of an error)

I called it a thinking tool that nobody is supposed to compute, and I also said it leaves out what the solution itself costs to build and to run. For deciding where AI belongs, all of that still holds. For asking somebody for money, the line has a bigger hole than the missing cost. "Time saved" hides the biggest assumption in the whole case. A saved minute only becomes a saving when somebody banks it.

That is what this edition is about. Last time you ended up with an architecture, so you know what does the work and how much of that is AI. Now it has to pay for itself. On the flowchart that is the final check, which starts with whether the solution delivers enough value for its total cost. This one is for whoever has to ask for the money, and for whoever has to say yes or no to it.

A prototype can prove that the solution works and still say very little about whether anybody should fund it, and that is how business cases turn optimistic by accident. The pilot saves time, so the minutes get multiplied by salary. Everybody with a licence becomes a user. The model price becomes the solution cost, and accuracy becomes business success. Each step looks reasonable on its own. Together they add up to value that will probably never show up.

It shows in the results as well. Gartner reviewed nearly 1,000 case studies, and on 26 October 2026 it reported that fewer than 10 per cent of agentic AI deployments are delivering a robust return on investment. Agentic means built around agents that plan and act on their own.

"Should we fund this?" is really four questions. Technically, does it meet the required quality on the task? Operationally, does it run reliably with the review, support, security and monitoring it needs? Economically, does the captured value exceed the lifecycle cost by enough? That is everything it costs, from building it to switching it off. And organisationally, will behaviour, process and ownership change enough for the value to appear? A successful prototype might have answered only the first.

## 1. Cost the system, not the model

Start with the cost the one-liner left out. The model is rarely the solution: around it sit identity, data sources, search, integration logic, prompts, validation, tool calls, human review, monitoring, security controls and support. Agents add orchestration on top, which is the code that coordinates the steps. With it come more model turns, external APIs and exception handling. Quoting the model price as the solution cost is like pricing a restaurant meal by the potatoes.

Split the lifecycle cost into four: build, run, maintain and change, and exit.

![Card: What the solution costs, from building it to switching it off, in four parts. Build: discovery and analysis, process redesign, engineering and integration, data preparation, evaluation assets, security and compliance work, change management. Run: licences, inference or hosting, retrieval, compute and storage, external tools and APIs, human review, monitoring and evaluation, operations and support. Maintain and change: upkeep of prompts, rules and workflows, provider and model changes, regression evaluation, index maintenance, incident response, somebody who keeps owning it. Exit: switching provider, migrating off a model that gets retired, decommissioning, getting your data and evaluation assets out. The model price is one line under Run.](02-lifecycle-cost.png)

Inference is the model doing its work, and retrieval is looking up data for it. Regression evaluation means checking that a change didn't make things worse.

Charge the alternatives fairly while you are at it: AI shouldn't carry the integration cost while the deterministic option is imagined as free. That is the option built from fixed rules and ordinary code. Human review deserves its own line too, because a model call that costs a few cents and creates three minutes of specialist review has stopped being a few-cent transaction.

Next to that there are the shared costs: gateways, search, model deployments, observability and a platform team make a use case look cheap for as long as their costs live in somebody else's budget. Observability is the tooling that shows what the system is doing. Distinguish the direct use-case cost, the shared platform cost, committed capacity and central engineering and operations. Then allocate the shared part with a driver you can defend, such as eligible transactions, successful outcomes, active users or reserved capacity.

A perfect forecast is too much to ask, so what you are after is not missing something big enough to change the decision, and a denominator you can live with. That denominator is the end-to-end cost per successful business outcome. Cost per model call doesn't come close.

## 2. Ask what happens to the released time

Take the ticket triage from last time, where incoming tickets are read and routed. It got three minutes faster per ticket, and at 8,000 tickets a month that released 400 hours. I called that a fact about capacity and left the money for this edition. Multiplying those hours by a loaded salary is easy, and it is often wrong. A loaded salary is the salary plus everything else an employee costs. If the train gets you to work ten minutes earlier, your employer didn't save ten minutes of salary. You had a coffee.

You don't have to take my word for how common the shortcut is. Microsoft's own guidance for measuring Copilot Studio agents warns against what it calls the time-savings trap, and explains its Agent Assisted Value formula on the same page:

![Card: The default is hours times salary. Microsoft's guidance for measuring Copilot Studio agents carries both of these on one page. The warning: claiming value on theoretical time savings alone undermines credibility. The formula: Agent Assisted Value is the hours an agent assisted, times an hourly rate. The worked example takes 1,440 hours a month at the default rate of 72 dollars per hour, which becomes about 1.24 million dollars a year.](03-hours-times-salary.png)

To be fair to them, the rate is adjustable. The page does tell you to build a chain of evidence from adoption through operational KPIs to business outcomes. But the default is what you see on the card, and defaults are what end up in the slide deck 😉

Four different things can happen to released time: a cashable saving, avoided cost, released capacity or increased throughput.

![Card: Four things can happen to released time. Three minutes less triage per ticket released 400 hours a month. One, a cashable saving: actual spend falls, because overtime disappears, contractor use drops or a paid service is retired. Two, avoided cost: credible future spend no longer happens, which only holds if the growth and the hiring plan were real. Three, released capacity: the same people have time for other work, which is valuable and a long way from cash. Four, increased throughput: the same people process more useful work, which only counts when the demand exists. Pick the path you actually expect, because the same hours can't be counted twice.](01-released-time.png)

Take avoided cost. If the existing team absorbs forecast growth without four planned hires, the avoided cost is the cost of those hires, but that only holds if the growth and the hiring plan were real.

Released capacity is valuable, certainly where expertise is scarce. Double the capacity where there is nothing extra to do and you have headroom, which is something else than value.

All four can justify an investment. They are four different financial outcomes though, and they should be presented that way.

## 3. Show how the value gets banked

The flowchart says to define how value is captured. For every benefit that matters, that means tracing the mechanism:

```text
operational change
-> changed behaviour or process
-> business outcome
-> financial or strategic value
```

For avoided hiring, that looks like this:

```text
3 minutes less triage
-> 400 hours/month released
-> team absorbs forecast growth
-> four planned hires avoided
-> avoided fully loaded employment cost
```

Here is the same thing for quality:

```text
routing error rate falls
-> fewer transfers and repeated investigations
-> less rework / fewer service failures
-> measurable annual value
```

If you can't explain one of the arrows, the benefit isn't finished.

Rework is real, by the way. BetterUp and the Stanford Social Media Lab surveyed 1,150 US desk workers in September 2025, and 40 per cent had received AI-generated work in the previous month that looked finished and wasn't. Each incident took about two hours to sort out. It is a self-reported survey from a company that sells coaching. I am deliberately leaving its cost figure out, because that one is hours times salary again. The two hours belong in your quality line, though.

Revenue needs tighter attribution than that: a faster response might improve conversion, but AI doesn't get the credit for what pricing, the campaign or the sales team did. Use the value you can attribute, such as incremental contribution margin. That is the extra revenue minus the costs that come with it. Keep gross revenue out of the benefits column.

Risk needs the same discipline: a ten million euro exposure doesn't become ten million euros of AI value because one contributing failure got a bit less likely. A simple place to start:

```text
expected loss = probability x consequence
```

The benefit is the reduction in expected loss that you can defend. That is a lot less than the whole exposure. Expected value doesn't overrule a hard safety, legal, security or compliance limit either. Some outcomes stay unacceptable however unlikely they are.

Strategic benefits such as resilience, decision speed or employee experience are allowed to stay non-financial. That is probably better than monetising them through three layers of speculation. The same goes for a pilot you buy to learn, which is a perfectly legitimate purchase. Label it as learning, cap the budget and the duration, and write down what you expect to know at the end. What it can't do is turn into the business case afterwards because the money's already spent.

Then the mistake that makes every case look twice as good: counting the same capacity more than once. The same 400 hours can't be a productivity saving, four avoided hires and 20 per cent more throughput at the same time, because those are alternative uses of one pool. Pick the path you actually expect, and treat the others as scenarios you don't add up.

## 4. Access isn't adoption

"Will people use it?" is one of the questions in the final check. A gym membership is access. It says nothing about adoption. Adoption says nothing about successful use, and successful use still has to turn into captured value.

Define the success event first, before anybody looks at pilot results. For a service-desk agent these are five different things:

- an answer was generated
- the recommendation was accepted
- the ticket was resolved
- the ticket was resolved without reassignment
- the ticket was resolved within SLA and not reopened within seven days

The SLA in that last one is the agreed service level. Choose the one the business cares about, fix the observation window, and keep it fixed, because if "successful" moves after you have seen the data, every unit cost and every break-even moves with it.

Then model the funnel:

![Card: From a licence to a result, in six steps, each smaller than the one before it: eligible users or transactions, access and activation, active use, eligible workflow attempted, successful outcome, repeat use. What leaks out on the way: bypass, abandonment, falling back to the old process, escalation to a human and failed attempts.](04-adoption-funnel.png)

Measure what leaks out as well, at every step.

This is where the organisational part stops being soft: the AI can perform well while staff avoid it because the old way takes fewer clicks. Managers can put a second review on top of it. Users can hand it the easy work and keep the difficult cases that justified the investment in the first place. We all do this with new tools.

I have been on the building side of this. We built a tool for managing Entra ID and Active Directory. Its UI allowed a leaner and more streamlined management process than Active Directory's own tools. But the service desk it was intended for knew the Microsoft tooling, and they could use that for the job. They didn't like the change. The intent behind the tool was good, but nobody ever talked with them to see if they wanted it. We ended up with a solution for a non-existing problem.

Find out who owns adoption and which behaviour has to change. Do the incentives line up? Does using it create new administrative work? Will management really reallocate the capacity that comes free?

## 5. Ask for the break-even conditions, not the ROI percentage

One optimistic ROI figure hides too much. The conditions under which the investment works are rather more useful. Break-even is the point where the benefit has paid back the cost.

Track the unit economics first, which is what one piece of work costs and brings in: cost per eligible transaction, cost per successful outcome, benefit per successful outcome, net value per successful outcome, and human minutes per successful outcome.

Two simplified relationships show the logic:

```text
break-even successful outcomes = fixed cost / net value per successful outcome

break-even adoption = required successful uses / eligible uses
```

A real case with variable operating cost and several years in it needs a fuller model, but the questions stay the same.

How many successful outcomes pay back the fixed investment over the decision horizon, the period you are deciding for? That is the break-even volume. What share of eligible work has to go through the solution successfully? That is the break-even adoption. If the case needs 80 per cent while the pilot settles at 25, model quality has probably stopped being your problem.

What success rate do you need once errors, rework and escalation are costed? That is the break-even quality. How much mandatory human inspection can remain before the benefit is gone? That is the break-even review time, because a human in the loop isn't free.

What is the maximum end-to-end cost per successful outcome the design can carry? That is the break-even unit cost, and it is a present for the engineers. They no longer have to vaguely "reduce AI cost", because they now get a number the system has to stay under while it still meets the quality bar.

The traditional measures sit around those thresholds. You will know this one:

```text
ROI = (total benefits - total costs) / total costs
```

Payback says when the captured benefit has recovered the investment. For cases that run over several years there is NPV, net present value. It discounts the future cash flows, because money later is worth less than money now. Use the rate your finance department already uses. I will not invent a universal one here.

## 6. Find the assumption that flips the answer

Every business case contains uncertainty. Show it.

Use (at least) a conservative, an expected and an optimistic scenario, and make every difference between them traceable to an explicit assumption. Vary assumptions that depend on each other together as well. Otherwise you stack individually optimistic values that could never occur at the same time.

Scenarios and sensitivity analysis answer different questions. A scenario describes a plausible combination. Sensitivity analysis changes the few individual assumptions that are able to flip the decision: eligible volume, adoption, success rate, rework, review time, captured labour value, avoided hiring, unit operating cost, and attributed revenue or quality improvement.

If halving the model price barely moves the case while adoption dropping from 60 to 35 per cent destroys it, then adoption is the number to watch.

Label the evidence behind each assumption that matters:

- observed production measure
- contractually known cost
- historical forecast
- pilot estimate
- management assumption
- strategic hypothesis

Don't read that as a confidence score. What it shows is which weak assumption is carrying the result.

Before-and-after comparisons are likely to overstate value when demand, staffing or quality was already moving. So ask what would have happened anyway. Where it matters, improve the answer with a comparable period, a trend-adjusted baseline, a phased rollout, a matched group or a workflow that was held out. The baseline is your measured starting point. Held out means deliberately left without the solution, so you can compare. Nobody is asking for an academic experiment, as long as it prevents the obvious attribution error.

Leave the sunk cost out of it too. That is the money that is already spent. "We already spent three hundred thousand euros" is a fact for the governance file, and a poor reason to spend the next three million.

## 7. Turn the business case into the pilot contract

At this point the business case stops being a persuasive document and becomes a test. Last time you wrote down the quality conditions before the pilot. Now the economic ones join them:

```text
from last time
successful outcome rate       >= use-case threshold
high-severity error rate      <= risk threshold

new in this edition
median human review           <= break-even review time
cost per successful outcome   <= break-even unit cost
eligible-workflow adoption    >= break-even adoption
```

Your use case supplies the thresholds. You define the decisions before the results are in as well, and there are five of them: proceed, redesign, narrow, replace and stop.

![Card: Five decisions, defined before the results are in. Proceed: quality, adoption, unit economics and value capture are supported. Redesign: the problem is still worth solving, but the process or the architecture is wrong. Narrow: the economics only work for a subset of users, transactions or actions. Replace: a deterministic, statistical, hybrid or human alternative wins. Stop: the evidence no longer supports enough captured value for the cost and the risk.](05-five-decisions.png)

A business case that can't return "stop" is a brochure.

It doesn't end at launch either. Production is where estimated value becomes realised value… or doesn't. Keep comparing the forecast with actual adoption, successful outcomes, error severity, review effort, unit cost and the captured outcome. Set a review rhythm that fits the use case, and review earlier when something material changes, which can be pricing, adoption, workload mix, review effort, quality, the baseline, or the way the value was supposed to be captured.

Pricing is a very real trigger. Take the 12-hour prompt cache on Azure OpenAI, a way to reuse the unchanged start of a prompt. On the newer model families, writes to it became chargeable for usage from 1 November 2026. Nobody's architecture changed that day, but their unit cost did.

A solution that passed its business case once might stop passing it later. So keep measuring, and keep making the decision with better evidence. The original decision doesn't need defending for ever.

## Fair question: no forecast survives production, so why bother?

Because it doesn't have to survive, as long as it tells you which assumption failed. Without it you only find out that the money's gone. With it you find out that adoption stalled at 25 per cent, or that review takes four minutes instead of one, and both of those are things somebody can fix or stop.

## The spreadsheet isn't there to make AI look investable

It records the assumptions under which the investment would make sense, and that is enough.

The strongest AI business case is the one whose assumptions can be measured, whose value can really be captured, and whose failure conditions were written down before anybody became committed to the answer. The size of the projected benefit has very little to do with it.

That leaves one technical question, and it is a precise one now. Where does the production cost come from? And which engineering changes bring down the cost per successful outcome without crossing the quality line that made the case work? More on that in the next edition!

A tool to enhance, not to replace. And now you can show what it enhanced, by how much, and who banked it.
