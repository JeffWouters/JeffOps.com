---
number: 7
title: The AI Fit Test: should AI do the work, build what does it, or stay out of it?
date: 2026-11-25
slug: ai-fit-test
draft: true
cover: cover.jpg
cover_alt: The AI Fit Test. Do the work. Build the tool. Or stay out. One task branches into three outcomes: AI does it, on every run. AI builds it, build once and run without AI. No AI needed, simplify first.
description: Before asking which AI tool to buy, ask what should do the work. Seven questions that sort a task into AI at runtime, AI that builds the automation once, or no AI at all, with a five-question quick screen in the middle.
---

Six editions in, I've spent a lot of words on how AI works, where it fits, how to learn with it, and who carries the blame when it's wrong. This one is the practical part. It's a way to decide what to point AI at in your own business, without guessing and without falling for the hype, and whether AI should do that work every time or only once.

So this one is for whoever has to decide where AI goes, and for whoever has to build it afterwards. It comes in three steps: the problem, a quick screen, and what should do the work.

![Card: The extended AI Fit Test as one flowchart: seven questions, top to bottom, stopping at the first answer that gives an outcome. One: what is the problem? No real, measurable problem means don't automate and don't use AI. Two: can we eliminate or simplify it? Yes means change the process, policy or data. Then the quick screen: break the work into tasks and put each through the five questions of the simple AI Fit Test. A task that fails stays with a person. Three: can deterministic automation handle it? Yes means build rules, workflows, APIs or scripts, with AI helping to write them. Four: can a statistical or algorithmic model solve it? Yes means use a traditional model. Five: can AI help create a non-AI solution? Yes means AI figures it out once and a deterministic solution runs in production. Six: does the task require AI at runtime? No means revisit the alternatives. Seven: what portion of the work can AI handle? Only part means a hybrid architecture. Most or all means AI in production, with guardrails, validation and monitoring. Throughout the process: count cost per successful outcome, evaluate quality, risk, security and compliance, plan human oversight, use model routing, caching and context optimisation, define how value is captured, and set evaluation and stop criteria before you build. Final check: does it deliver enough value for its total cost, are the thresholds realistic and testable, will people use it, is there a plan to measure and optimise, and what evidence would make you stop? The goal is not to use AI. The goal is to solve a real business problem in the most effective, reliable and economical way.](extended-fit-test-flowchart.png)

## You're asking the wrong question

The first question on the whiteboard is usually some version of "where can we use AI?" It sounds practical, but it quietly assumes the answer is "everywhere, we just have to find the spots". It leads to bolting AI onto things because you can.

AI predicts, it doesn't think. That single fact shapes everything it can and can't do reliably. Ask "can AI do this?" and the answer is almost always a technically impressive yes. The question to ask is "should AI do this, given how it actually works?"

## AI maps to types of work, not to teams

AI doesn't replace departments. It doesn't "do marketing" or "do engineering" or "do support". Those are job titles. Each one is a bundle of a dozen very different kinds of work, stitched together by a human using judgement.

What AI replaces, or more honestly assists with, is specific, well-defined pieces of work inside those roles. Think "classify this incoming ticket" where you'd say "support", and "scaffold this boilerplate" where you'd say "engineering". The unit that matters is the task.

So the work starts before you evaluate any tool. Take the messy, human, end-to-end process and split it into its component tasks. Only then can you sensibly ask which of those pieces AI belongs anywhere near. You can't evaluate what you haven't decomposed.

## AI every time, or AI once?

One more thing to settle first, because it changes what you're looking for.

Using AI to figure a task out every time, and to carry it out as well, is costly. You pay for the figuring out on every run. Using AI to figure it out once and generate the automation or the algorithm is far more cost efficient. That's what runs the next times, and it runs without AI.

Take this very edition. Having AI post it on LinkedIn, on my own website and later possibly on Medium costs quite a lot of tokens. And none of the three needs any figuring out. My website is static, so that's a local save and a git push. Posting to LinkedIn and to Medium can be scripted as well. So AI can generate the automation that posts to all three, and from that point on I use that to post new articles.

So "should AI do this?" has three answers. AI does the work. AI builds the thing that does the work. Or the work never needed AI in the first place.

## Step one: the problem

This is where the extended AI Fit Test starts. It has seven questions, and the flowchart shows what to look for at each of them. The first two aren't about AI at all.

### 1. What is the problem?

It sounds too obvious to ask, which is probably why it gets skipped. If you can't measure the problem before you start, you can't show afterwards that anything improved. That's what a baseline is for. It's the measured starting point.

When there's no real problem, leave it alone and keep an eye on it.

### 2. Can we eliminate or simplify it?

A lot of work exists because nobody questioned the step before it. Removing a step costs less than automating it, and afterwards there's nothing left to maintain or to go wrong. So this question comes before any technology.

## Step two: the quick screen

What's left is work that has to be done. Break it into tasks, and put each task through five questions. This is the AI Fit Test in its simple version.

It's a screen. It tells you whether a machine can take the task safely, and how much checking that needs. Which machine is step three.

![Card: The quick screen of the AI Fit Test: five questions before you hand a task to a machine, one small task at a time. Is it structured? Is it repeatable? Is it verifiable? Is almost correct OK? Any one no means the task fails. Four times yes leads to question five, which overrules the other four: what does a mistake cost? Low cost: it passes. High cost but checkable: it passes, with a human check. High cost and uncheckable: it fails. A pass means a machine can take the task, not which machine.](quick-screen.png)

### Is the task structured?

A structured task has a clear input, a clear output and a predictable format. "Extract the payment terms from this contract" is structured. "Figure out our Q3 strategy" isn't.

The reason is simple: a language model predicts the next piece of text, and it does its best work when the field of plausible answers is narrow. The more open-ended the task, the faster the model drifts into confident nonsense.

### Is the task repeatable?

A repeatable task happens often, in roughly the same shape every time. That's where the time savings live.

A real one-off rarely benefits. If you spend an hour framing the task, checking the output and correcting it, and you only need it once, you might as well have just done it.

### Can you verify the output?

You need to be able to check, objectively and quickly, whether the result is correct. This is the one people skip, and it's the one that hurts most.

AI fails convincingly. The wrong answer looks exactly as polished as the right one. With no test, no ground truth and no fast way to catch a mistake, you're generating confident guesses and hoping. The stronger and faster your verification, the safer the use case.

### Is "almost correct" acceptable?

Being right 70 to 90 per cent of the time can be a huge time-saver, and it can be a liability.

In coding, "almost correct" is a 70 per cent head start. The compiler, the tests and the linter, a tool that flags sloppy code, catch a lot of the rest. In a legal paragraph, "almost correct" can mean twenty wrong words out of 200 that you have to hunt for, and any one of them could cost you.

### What happens when it's wrong?

This is the deciding question, the one that overrules the rest. When the task goes wrong, how far does the damage reach?

A low-cost error is fine. Think of a slightly clunky draft you'll edit anyway, or a first-pass summary. A high-cost error isn't, however structured or repeatable the task looks. Think of a wrong compliance call, a broken payment flow, or advice a customer acts on.

You started out measuring what the machine can do. Now you're measuring the cost of its failure, and that's the number that decides.

### What counts as a pass

A task passes when the first four answers are a yes. The fifth then sets the terms. With a low cost of failure, it passes as it is. With a high cost, it only passes if a person who can actually verify the output checks it first. A human who can't verify what they approve validates nothing. And with a high cost that nobody can check, it fails.

### The screen on real work

Take customer support, and break it apart first:

- Classifying and routing tickets is structured, repeatable, easy to verify and cheap when wrong. It passes.
- Drafting replies is structured and repeatable, but verification and error cost depend entirely on whether a human reads it before it goes out. It passes with a human check.
- Resolving the actual issue is ambiguous, context-heavy, judgement-driven and expensive when wrong. It fails.

Same department, three different verdicts. Engineering splits the same way:

- Boilerplate and testing are structured, repeatable and quick to check. Code runs or it doesn't, though a generated test still needs a look to see whether it tests the right thing. They pass.
- Architecture and cross-system design are ambiguous, high-stakes, and dependent on holding the whole system in your head. They fail.

That's the divide between local and global problems. Local, self-contained problems fit. Problems that span services and teams don't, because that stopped being pattern-matching and became judgement.

Legal and compliance has a catch. Scanning and extraction, which is pulling clauses or checking a contract against fixed criteria, does well on the first three questions. But a missed clause is expensive, so it only passes with a human check. Interpretation, risk calls and negotiation strategy fail all five.

Keep in mind what a pass means: a machine can take the task. For ticket routing that machine will often turn out to be plain rules, with no AI in it at all.

### A simple decision model

You don't need a spreadsheet for the screen. The reasoning fits on one line:

Value = frequency × (time saved − risk × cost of an error)

It's a thinking tool, and nobody is supposed to compute it. Inside the brackets is one run of the task. Time saved is the upside. The downside is how likely a mistake is to slip through, times how bad that mistake is. Put both in the same unit, hours or money, or you can't subtract one from the other. Frequency multiplies the whole thing, because a task that runs more often saves more time and also makes more mistakes.

A rare task has little to win in the first place. Most bad AI projects are ones where somebody looked only at the time saved.

The line leaves out what the solution itself costs to build and to run. That depends on what does the work, so it belongs to step three.

### What the failures have in common

The tasks that fail the screen share a few things: ambiguity, high-stakes decisions, cross-system thinking and a heavy load of responsibility.

None of those four is a failure of one particular model that the next version is likely to fix. They fall out of how AI fundamentally works: prediction without understanding, fluency without accountability. A better model makes the fluent output more convincing. The task stays just as much about judgement.

### The trap of taking the human out

The seductive move, once a task passes, is to remove the human entirely and let it run. That's usually the moment you stop automating work and start automating mistakes.

Taking the human out removes a cost, and it removes the validation step with it. Validation is the thing you can least afford to automate away. Without a check, AI doesn't notice it was wrong and correct itself. It just produces the next confident output and moves on.

It gets worse when one system's output feeds the next. The errors travel downstream and compound. Take a chain of five steps that are each 90 per cent reliable. The whole chain comes out at about 59 per cent, so four runs in ten end up wrong, with nobody in the loop to notice.

## Step three: what should do the work

A task that passed the screen can be handed to a machine. The remaining five questions decide which one. Take them in order, and stop at the first one that gives you an outcome.

### 3. Can deterministic automation handle it?

Deterministic means fixed rules and the same result every time. Rules are cheap to run, they give the same answer twice, and you can test them. That's why they go first. They do have to hold long enough to be worth building.

A support ticket that names the affected service goes to the team that owns that service. That's a lookup, and a rule does it. AI can still help you write the rule.

### 4. Can a statistical or algorithmic model solve it?

Some patterns can't be written down as rules, but they can be learned from examples. A traditional model does that for one narrow job, such as classification, which is sorting cases into categories. You can measure how well it does, and you can usually say why it decided what it did. That last part is called explainability.

Which tickets are likely to miss their deadline is a pattern in the tickets you've already closed. A traditional model can learn it.

### 5. Can AI help create a non-AI solution?

This is the question the cost argument is about. Sometimes nobody can write the rules down, but they're in there somewhere, in the cases you've already handled.

Say your tickets were routed for years by people who never wrote down how. AI can read those tickets, propose the routing rules and write the tests for them. After a review, the rules run on their own. AI figured it out once.

### 6. Does the task require AI at runtime?

At runtime means while the work is being done. A ticket that describes three symptoms in free text and names no service has to be read and interpreted, every single time. That needs AI.

If you can't point at the part of the task that needs reading and interpreting, be suspicious of your earlier answers. One of them was probably given too quickly.

### 7. What portion of the work can AI handle?

It's rarely all or nothing. The more of the work the rules take, the less you pay on every run. In the support example that's the split you've already seen, with one addition: a person takes the tickets AI isn't sure about.

Whatever does end up with AI needs guardrails, which are limits on what it may do.

### What you pay for, and what you check

With AI in production, the human check from the screen stays in place. With anything AI only helped to build, the build isn't the last bill. You pay again for each change.

Built once also means checked once. A generated rule that's wrong will be wrong on every run, until somebody catches it. So test what AI generated before it goes live, and give it an owner.

Most real work ends up as a mix, as the tickets show. That's why the test runs per task.

### Before you commit

Two short lists on the flowchart belong with this: what applies throughout the process, and the final check on whether the business case still holds. They're short on purpose. The next editions are about exactly them.

## Where to start

Start with the low-risk, high-frequency tasks. The boring, repetitive, easily checked work is where this quietly earns its place, and where a mistake costs you little. Keep a human in the loop there as well, especially at the start.

Small, controlled, boring adoption tends to beat a grand "AI transformation". Being honest about the failure modes matters more than how much you automate.

## Find the AI-shaped holes

AI is powerful because of how it works. It's a prediction engine trained on more human output than any of us will ever see, and it's rather good at structured, repeatable, verifiable tasks. It's limited for the same reason. It has no understanding, no judgement and no accountability, and it fails convincingly when it fails.

So break your business down, and find the places where the work already fits how AI works. Your company already has AI-shaped holes, and the job is to find them. Then decide for each one whether AI should do the work, or build the thing that does.

These three steps give you a direction. They don't yet tell you whether it's worth the money. More on that in the next edition!

A tool to enhance, not to replace.
