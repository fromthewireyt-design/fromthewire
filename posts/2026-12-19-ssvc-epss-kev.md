---
title: "SSVC, EPSS, and KEV: From Noise to Decisions"
date: 2026-12-19
order: 2
description: Why a 9.8 severity score isn't automatically urgent, and how KEV, EPSS, and SSVC help you decide what actually goes first.
tags: [cybersecurity, vulnerability-management]
---

## 1. The Monday Morning Problem

Alright, grab your popcorn. Let’s talk tech.

I spend a lot of my time in meeting rooms with security teams. Some are planners. Some are the ops crew who keep things running. And there’s one scene I hear about again and again.

Monday morning. A new security alert drops. The bug scores 9.8 out of 10 on the usual severity scale. The boss is pinging. Vendors are emailing. The scanner lights up hundreds of machines. And last week’s work isn’t even done yet.

Here’s the catch. A 9.8 isn’t rare anymore. About [half of all rated bugs](https://www.stingrai.io/blog/epss-statistics-2026) land in High or Critical. When half the list says “urgent,” the word stops meaning much.

So the real question is: where do you start? And how do you explain that choice to your boss?

That’s what this post is about. Three free tools that, used together, help answer exactly that.

Quick note before we start. I’ve never run a patching queue myself, and I don’t want to oversimplify a hard job. This is just how I see it, and it’s what I stand for when I talk with the teams who do.

Quick vocab:

- A **vulnerability** is a weakness in software that an attacker could abuse.
- A **CVE** is its public ID number, like a case number, so everyone talks about the same bug.
- An **exploit** is the actual attack that uses it.

## 2. Four Tools, Four Questions

Most people already know CVSS, the 0-to-10 severity score. The other three are the stars of this post.

What clicked for me is that these aren’t competing scores. Each one answers a different question:

| Tool | The question it answers | What you get |
| --- | --- | --- |
| CVSS | How bad could this be? | A score from 0 to 10 |
| EPSS | How likely is an attack soon? | A chance, like 5% |
| KEV | Is it already being attacked? | Yes or no |
| SSVC | So what should I do? | A decision, like “act now” |

Here’s the analogy I keep coming back to:

- CVSS tells you how dangerous the weapon is.
- EPSS tells you how likely someone is to pull the trigger.
- KEV tells you someone already did.
- SSVC is what you decide to do about it.

And here’s the fun part. A “critical” bug and a bug that’s “likely to be attacked” are often [not the same bug at all](https://www.stingrai.io/blog/epss-statistics-2026).

## 3. KEV: The “It’s Already Happening” List

KEV stands for Known Exploited Vulnerabilities. It’s a list run by CISA, the US government’s cyber agency.

A bug only goes on the list when there’s proof attackers are actually using it. Think of it as the wall of “wanted” posters. Not a guess. A record of things that already happened.

It’s also short. [About 1,800 entries](https://www.stingrai.io/blog/epss-statistics-2026), out of hundreds of thousands of known bugs. That’s what makes it so useful.

It has limits, of course. It lags behind real attacks. It sees the world mostly through US eyes. And a bug that’s not on the list isn’t automatically safe.

But my takeaway is simple. If a bug is on KEV and you run that software, stop debating. Start fixing.

## 4. EPSS: The Weather Forecast for Bugs

EPSS is a model from [FIRST](https://www.first.org/epss/), a global community of security response teams. It estimates the chance a bug gets attacked in the next 30 days. It’s free and updated every day.

I think of it as a weather forecast. “70% chance of rain” means grab an umbrella. “2% chance” means you’re probably fine.

And most bugs get a very sunny forecast. The [vast majority](https://www.stingrai.io/blog/epss-statistics-2026) score under 1%.

There’s one trap worth knowing. EPSS shows two numbers: a chance and a percentile. They’re not the same thing.

A bug in the 90th percentile sounds terrifying. But that just means it ranks higher than 90% of other bugs. The actual chance is only about 4%. It’s like being the tallest person in a room full of kids. Tall for the room. Not actually tall.

EPSS also knows nothing about your environment. Everyone gets the same score.

So I use EPSS to **sort** a to-do list. Not to **cross things off** it.

## 5. SSVC: The Decision Maker

SSVC is short for Stakeholder-Specific Vulnerability Categorization. Quite a mouthful. It comes from [CERT/CC](https://certcc.github.io/SSVC/howto/cisa_response/) at Carnegie Mellon University, and CISA made its own version.

Instead of a number, SSVC gives you a decision. It gets there by asking five plain questions:

1. **Is anyone attacking with it yet?**
2. **Can the attack be automated** to hit lots of targets at once?
3. **How much control would an attacker get?** A little, or everything?
4. **How important is the affected system to you?**
5. **How much harm could it cause** to customers or the public?

Public data can answer the first three. Only you can answer the last two.

I love that part. Two organizations can look at the same bug and both be right with different decisions.

[CISA’s version](https://cisa.gov/ssvc) ends in one of four outcomes:

- **Track:** fix it in the normal update cycle.
- **Track\*:** same, but keep a closer eye on it.
- **Attend:** a manager looks at it, and it gets fixed sooner.
- **Act:** leadership gets involved, and it gets fixed as fast as possible.

To picture questions 4 and 5, imagine a bank. “How important is this system?” might mean: does it run payments or the mobile app? “Harm to others?” might mean: what happens to customers if it goes down?

## 6. How They Work Together

Here’s how I picture it: KEV is the bouncer, SSVC is the brain, and EPSS sorts the line.

![Flow diagram: a new advisory first checks whether the asset is affected, then whether it is on KEV, then goes through the SSVC decision tree into Act, Attend, Track* or Track, with EPSS ordering the queue inside each group](/images/ssvc-epss-kev-flow.svg)

In plain steps:

1. **Know what you have.** None of this works without a good list of your systems, which ones face the internet, and how important each one is. In a lot of my conversations, this is where teams get stuck. And the scanners and inventory tools you already bought only help if someone keeps them tuned and up to date.
2. **Check KEV first.** On the list and you run it? Treat it as under attack.
3. **Let SSVC set the urgency.** Track, Track\*, Attend, or Act.
4. **Use EPSS to sort each group.** Ten “Attend” items? Higher EPSS goes first.
5. **Check again when things change.** A bug landing on KEV, or a server suddenly facing the internet, can flip the answer.

## 7. Same Bug, Three Stories

Back to that Monday morning. Say the bug is in a popular web server, the kind of software that runs everything from public websites to small internal tools. It’s on KEV, it can be automated, it gives an attacker full control, and EPSS says 90%.

Now drop it into three organizations:

| Organization | Their situation | Decision |
| --- | --- | --- |
| Bank A | Runs the online banking site customers use every day | **Act:** patch as fast as possible, check if they were already hit |
| Company B | Runs a small internal test site, no real data, cut off from everything important | **Attend:** still gets fixed sooner than usual, but nobody cancels their weekend |
| Company C | Runs the same software, but the bug lives in an optional module they never installed | **Not affected:** write down the proof, check again if things change |

Same bug. Three right answers.

Now the flip side. A popular software library gets a 9.1 and blows up on social media. But it’s not on KEV, nobody has a working attack, EPSS is tiny, and it only runs in a few unimportant internal apps. That’s **Track**. Lots of noise, very little evidence. It still gets watched, and if the evidence changes, so does the decision.

## 8. Things I Keep in Mind

- **Bad inputs, confident outputs.** If your list of systems is wrong, SSVC gives wrong answers that look very convincing.
- **“Track” isn’t “ignore.”** It still gets fixed, just on the normal schedule.
- **Attackers adapt.** They go after whatever defenders tend to overlook.
- **Local context matters.** KEV and EPSS may not reflect what’s hitting your part of the world.
- **It’s a way to prioritize, not a compliance checklist.** Local regulations still apply.

## 9. Wrapping Up

What I like about these three together is how they split the job. KEV gives you evidence. EPSS gives you odds. SSVC connects both to the context only you have.

The result is a decision you can explain. Why this one gets fixed in days. Why that one just gets watched.

So, back to that Monday morning. The alert is still there, and the scanner is still noisy. But now there’s a calmer way to decide what goes first.

> “A score tells you how loud a signal is. A decision tells you what it means.”

## References

- [Stakeholder-Specific Vulnerability Categorization (SSVC)](https://cisa.gov/ssvc), CISA
- [How to Use the CISA Response Timeline SSVC Decision Tree](https://certcc.github.io/SSVC/howto/cisa_response/), CERT/CC
- [Exploit Prediction Scoring System (EPSS)](https://www.first.org/epss/), FIRST
- [EPSS Statistics 2026: Score Distribution, Thresholds, KEV Overlap and EPSS vs CVSS](https://www.stingrai.io/blog/epss-statistics-2026), Stingrai
