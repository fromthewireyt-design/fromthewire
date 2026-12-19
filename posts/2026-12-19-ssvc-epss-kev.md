---
title: "SSVC, EPSS, and KEV: From Noise to Decisions"
date: 2026-12-19
description: Why a CVSS 9.8 isn't automatically urgent, and how KEV, EPSS, and SSVC help you decide what actually goes first.
tags: [cybersecurity, vulnerability-management]
---

## 1. The Number That Got Me Hooked

Alright, grab your popcorn. Let’s talk tech.

Here’s a stat that surprised me while digging into this topic. A vulnerability in the 90th percentile of EPSS, a model that predicts which security flaws attackers will actually use, has less than a 4% chance of being exploited in the next month. Ninetieth percentile sounds terrifying. Four percent doesn’t. That gap sent me down a rabbit hole, and this post is what came out of it.

Some context: I’ve never worked on an operations team or owned a patching queue. I just like this stuff, and I get to talk with a lot of people who do that work every day. One scene comes up in those conversations again and again.

Monday morning. A security advisory drops for a vulnerability with a CVSS score of 9.8 out of 10. (CVSS is the standard way to rate how severe a flaw is, technically.) The management chat goes wild, vendor emails pile up, and the scanner flags hundreds of machines. The team has a few hours to decide what to do, and last week’s work still isn’t done.

The catch is that a 9.8 isn’t rare anymore. Roughly 52% of CVSS-rated vulnerabilities land in High or Critical ([Stingrai, December 2026](https://www.stingrai.io/blog/epss-statistics-2026)). When half the list says “urgent,” the word stops helping.

So the real question becomes: where do you start, and how do you explain that choice?

There are three free, public tools that I think answer this really well when you use them together, and that’s what this post is about. If you’re new to security, the main sections should make sense without any background. If you do this for a living, the “Going Deeper” section at the end has the gritty details.

Quick vocab before we go. A **vulnerability** is a weakness in software that an attacker could abuse. A **CVE** is its public ID number, like a case number, so everyone can talk about the same bug. An **exploit** is the actual code or technique that abuses it.

## 2. CVSS Plus Three: Four Different Questions

CVSS is the one most people already know. The other three are what this post is about. What clicked for me is that these four aren’t competing scores. Each one answers a different question:

| Tool | The question it answers | What you get |
| --- | --- | --- |
| CVSS | How bad could this be, technically? | A score from 0 to 10 |
| EPSS | How likely are attackers to use it in the next 30 days? | A probability from 0 to 1 |
| KEV | Is someone already using it in real attacks? | On the list, or not |
| SSVC | Given all that and my own situation, what should I do? | A decision, like “act now” or “keep an eye on it” |

The fun part: CVSS and EPSS barely agree with each other. Vulnerabilities rated Critical have a median EPSS of just 0.010, around 1% ([Stingrai](https://www.stingrai.io/blog/epss-statistics-2026)). “Severe” and “likely to be attacked” turn out to be very different things.

The analogy I keep coming back to:

- CVSS tells you how dangerous the weapon is.
- EPSS tells you how likely someone is to pull the trigger.
- KEV tells you someone already did.
- SSVC is what you decide to do about it, given where you’re standing.

## 3. KEV: Someone Already Did It

KEV stands for Known Exploited Vulnerabilities. It’s a catalog run by CISA, the US government’s cybersecurity agency, and a vulnerability only gets added when there’s evidence attackers are actually using it. As of 30 November 2026 it had 1,810 entries ([Stingrai](https://www.stingrai.io/blog/epss-statistics-2026)), which is tiny next to the hundreds of thousands of known vulnerabilities.

That’s why I think of KEV as the strongest of the three signals. It isn’t a guess. It’s a record of things that already happened.

Another stat that surprised me: about 24% of KEV entries have a low EPSS score, under 0.1. So the prediction model sometimes misses bugs that are already being exploited. When the two disagree, I’d trust KEV.

KEV has its limits too. It lags behind real attacks, it sees the world mostly from a US point of view, and a bug missing from the list isn’t automatically safe. Other catalogs and regional threat intelligence help fill those gaps.

For me, the takeaway is simple. If something is on KEV and you actually run that software, the “is this real?” debate is over. What’s left is how fast you can deal with it.

## 4. EPSS: Let’s Talk Odds

EPSS, the Exploit Prediction Scoring System, is a model from FIRST (a global community of security incident response teams). It estimates the chance a vulnerability gets exploited in the next 30 days. It’s free, updated daily, and you can look up any CVE on the [FIRST website](https://www.first.org/epss/). The current version, EPSS v5, has been live since June 2026.

What surprised me most is how small most scores are. Of nearly 417,000 vulnerabilities scored on 2 December 2026, 63.8% came in under 0.01 (1%), and only 1.1% reached 0.5 (50%) or higher ([Stingrai](https://www.stingrai.io/blog/epss-statistics-2026)).

Which brings me back to the stat that hooked me. EPSS gives you two numbers, a probability and a percentile. **The percentile is a ranking, not a chance.** Being in the 90th percentile just means a vulnerability scores higher than 90% of the others, and that still works out to roughly a 4% probability. A dashboard that shouts “90th percentile!” can make something look a lot scarier than it is.

EPSS has two blind spots worth knowing. It knows nothing about your environment, so everyone gets the same score. And when the model is updated, scores shift, so old and new numbers aren’t directly comparable.

That’s why I see EPSS as a great way to **order** a to-do list, but not a reason to **cross things off** it.

## 5. SSVC: Turning Signals into a Decision

SSVC (Stakeholder-Specific Vulnerability Categorization, quite a mouthful) is the piece that ties everything together. It was created by CERT/CC at Carnegie Mellon University, and CISA built its own version. Instead of a number, it gives you a decision.

It gets there by walking through five plain questions:

1. **Is anyone exploiting it?** No; there’s public proof-of-concept code (a PoC, basically a demo showing the attack works); or yes, it’s happening.
2. **Can the attack be automated?** In other words, could an attacker hit lots of targets at once?
3. **How much control would an attacker get?** Partial or total.
4. **How important is the affected system to you?**
5. **How much harm could it cause beyond that system,** to customers or the public?

The first three can usually be answered from public data that CISA publishes. Only you can answer the last two, and I love that part: two organizations can look at the same vulnerability and both be right with different decisions.

CISA’s version lands on one of four outcomes ([CISA](https://cisa.gov/ssvc)):

- **Track:** nothing special for now; fix it in the normal update cycle.
- **Track\*:** same, but keep a closer eye on it.
- **Attend:** a supervisor needs to look at it; fix it sooner than usual.
- **Act:** leadership gets involved; fix it as soon as possible.

To make questions 4 and 5 concrete, picture a bank. “How important is this system?” might mean: does it run core banking, payments, or the mobile app? “Harm beyond the system” might mean: what happens to customers and public trust if it’s compromised?

## 6. How I Picture It Working

Here’s how I picture the three working together: KEV is the bouncer, SSVC is the brain, and EPSS sorts the line.

![Flow diagram: a new advisory first checks whether the asset is affected, then whether it is on KEV, then goes through the SSVC decision tree into Act, Attend, Track* or Track, with EPSS ordering the queue inside each group](/images/ssvc-epss-kev-flow.svg)

In plain steps:

1. **Know what you have.** None of this works without a decent list of your systems, which ones face the internet, and how important each one is. From what I hear, this is where a lot of teams get stuck.
2. **Check KEV first.** If a vulnerability is on the list and you run the affected software, treat it as actively exploited.
3. **Let SSVC decide the urgency.** Combine the public answers with your own context to get Track, Track\*, Attend, or Act.
4. **Use EPSS to sort within each group.** If there are ten “Attend” items, the ones with higher EPSS probably go first.
5. **Re-check when things change.** A bug landing on KEV, or a server suddenly facing the internet, can change the answer completely.

The practitioner details, like deadlines, data quality rules, and some code, are in the “Going Deeper” section at the end.

## 7. Same Advisory, Three Stories

Let’s go back to that Monday-morning advisory and drop it into three different organizations. Say it’s a flaw in a VPN gateway, the box employees use to reach the office network from outside. It’s on KEV, the attack can be automated, it gives an attacker total control, and its EPSS is 0.9.

| Organization | Their situation | Decision |
| --- | --- | --- |
| Bank A | The gateway faces the internet and every employee uses it; it’s essential, and an attack would hurt customers | **Act:** patch within days, check whether they were already breached, all hands on deck |
| Company B | Same product, but only used in an isolated test lab | **Attend:** cut it off now, patch on a faster schedule |
| Company C | Same product, but verified testing shows the vulnerable feature can’t run in their setup | **Not affected:** document the evidence, and re-check if the setup changes |

Same bug, three right answers. That’s the part I find most interesting about this approach.

Now the flip side. Imagine a popular software library gets a CVSS 9.1 and blows up on social media. It’s not on KEV, there’s no public exploit, its EPSS is 0.004, and it only runs in a few non-critical internal apps. That lands on **Track**. Lots of noise, very little evidence. It still gets watched, and if the evidence changes, so does the decision.

## 8. Things I Keep in Mind

None of this is magic, and a few things can trip it up:

- **Bad inputs, confident outputs.** If the list of systems is wrong, SSVC hands back wrong decisions that look very convincing.
- **“Track” isn’t “ignore.”** It still gets fixed, just on the normal schedule.
- **Attackers adapt.** They look for whatever defenders tend to overlook, and sometimes chain small bugs into big ones.
- **Regional blind spots.** KEV and EPSS lean on data that may not reflect what’s hitting your part of the world, so local threat intel still matters.
- **It’s a way to prioritize, not a compliance checklist.** Local regulations still apply.

Like any approach, it should earn its place with results over time, not just because it sounds smart.

## 9. Wrapping Up

What I like about these three together is how they split the job. KEV gives you evidence, EPSS gives you odds, and SSVC connects both to the context only you have. You end up with a decision you can explain: why this one gets fixed in days, and why that one just gets watched.

So, back to that Monday morning. The advisory hasn’t changed, and the scanner is still noisy. But now there’s a calmer way to decide what goes first, and why.

I’m writing this from outside the ops room, as someone who just finds this stuff fascinating. If you handle these queues every day, I’d love to hear what I got wrong or what you’d add.

> “A score tells you how loud a signal is. A decision tells you what it means.”

## Going Deeper: For the Practitioners

This part is for anyone who wants the details behind the main story.

### EPSS thresholds in numbers

In Stingrai’s 10,000-CVE sample ([Stingrai](https://www.stingrai.io/blog/epss-statistics-2026)):

| Strategy | CVEs to handle | Share of expected exploitation covered |
| --- | --- | --- |
| EPSS ≥ 0.1 or on KEV | 429 | 57.0% |
| CVSS High and Critical | 5,167 | 71.5% |

The EPSS-plus-KEV route handles about 12 times fewer CVEs, with less coverage. FIRST calls 0.1 a common threshold, not an authoritative one, so where the line sits is a risk-appetite call. Thresholds tuned on EPSS v4 deserve a fresh look on v5.

### Setting the SSVC inputs

| Decision point | Values | Source |
| --- | --- | --- |
| Exploitation | None, Public PoC, Active | Public (CISA enrichment data, KEV) |
| Automatable | Yes, No | Public (CISA enrichment data) |
| Technical Impact | Partial, Total | Public (CISA enrichment data) |
| Mission Prevalence | Minimal, Support, Essential | Internal |
| Public Well-being Impact | Minimal, Material, Irreversible | Internal |

- **Exploitation:** Active when credible reporting shows exploitation in the wild (a KEV listing counts), even without a public PoC. Public PoC when there’s a verified PoC or a well-known exploitation method. None only when neither turns up. EPSS isn’t an SSVC input; a high score is a prompt to check exploitation intel.
- **Missing data** goes to analyst review, never to a low-risk default.
- **Applicability comes first.** If verified evidence shows the product isn’t affected (VEX “not\_affected”), the finding stays out of the SSVC queue. A feature that’s only disabled is a mitigation, so that finding stays in scope.
- **Labels.** Track, Track\*, Attend, and Act come from CISA’s tree. CERT/CC’s Deployer tree uses Defer, Scheduled, Out-of-Cycle, and Immediate, and includes system exposure as an input.

### BOD 26-04

CISA’s BOD 26-04, issued in June 2026, replaced BOD 22-01 for US federal agencies ([Tenable](https://www.tenable.com/blog/cisa-bod-26-04-FAQ-vulnerability-remediation-impact)). It uses four inputs: public exposure, KEV status, automatable, and technical impact. Agencies determine exposure; CISA supplies the rest. KEV plus Total control means 3 days with forensic triage when the asset is publicly exposed or the exploit is automatable. On an internal, non-automatable asset, the same pair gets 14 days. The other tiers are 3 days, 14 days, 60 days, and fix on system upgrade ([CERT/CC](https://certcc.github.io/SSVC/howto/cisa_response/)).

### Example SLAs

An illustration only; risk appetite and local regulation set the real numbers:

| Outcome | Example SLA | Decision owner | Extra action |
| --- | --- | --- | --- |
| Act | 72 hours | CISO and IT leadership | War room; forensic triage when triggered |
| Attend | 7–14 days | Security manager | Interim mitigation, internal heads-up |
| Track\* | Regular patch cycle | Vulnerability management team | Watch for KEV and EPSS changes |
| Track | Regular patch cycle | Operations team | None |

Baseline SLAs can be shortened for factors outside the tree, especially internet exposure.

### Measuring it

- **MTTR per outcome:** Act and Attend tracked separately.
- **KEV exposure window:** days a KEV-listed CVE stays open on internet-facing assets.
- **Catch rate:** share of CVEs that later hit KEV which were already in Act or Attend.
- **Decision quality:** whether Act and Attend calls were justified, and whether exposure went down.
- **Reclassification rate:** how often Track gets bumped up.

Quarterly recalibration makes sense, plus whenever EPSS changes models. Counting closed tickets alone rewards easy work over important work.

### Re-check triggers

A reassessment makes sense when a CVE hits KEV, new exploitation evidence appears, an asset becomes internet-facing or more critical, or a mitigation changes exposure. An EPSS jump re-sorts the queue and prompts an intel check, but doesn’t change the SSVC outcome on its own.

### The logic in code

```python
for cve, asset in findings:
    exploitation = "active" if cve.in_kev else cve.exploitation  # "none", "poc", "active" or None
    automatable = cve.automatable == "yes"
    internet_facing = asset.exposure == "internet-facing"

    # BOD 26-04: KEV + Total + (exposed or automatable) -> forensic triage
    if cve.in_kev and cve.technical_impact == "total" and (internet_facing or automatable):
        schedule_forensic_triage(asset)

    inputs = [
        exploitation,
        cve.automatable,
        cve.technical_impact,
        asset.mission_prevalence,
        asset.wellbeing_impact,
    ]
    if any(value is None for value in inputs):
        analyst_review.append((cve, asset))
        continue

    outcome = ssvc_tree(*inputs)
    deadline = map_sla(outcome, internet_facing=internet_facing)
    queue[outcome].append((deadline, cve.epss, cve, asset))

for outcome in queue:
    # earliest deadline first, then highest EPSS
    queue[outcome].sort(key=lambda item: (item[0], -item[1]))
```

## References

- [Stakeholder-Specific Vulnerability Categorization (SSVC)](https://cisa.gov/ssvc), CISA
- [How to Use the CISA Response Timeline SSVC Decision Tree](https://certcc.github.io/SSVC/howto/cisa_response/), CERT/CC
- [Exploit Prediction Scoring System (EPSS)](https://www.first.org/epss/), FIRST
- [EPSS Statistics 2026: Score Distribution, Thresholds, KEV Overlap and EPSS vs CVSS](https://www.stingrai.io/blog/epss-statistics-2026), Stingrai, 3 December 2026
- [CISA BOD 26-04 FAQ](https://www.tenable.com/blog/cisa-bod-26-04-FAQ-vulnerability-remediation-impact), Tenable
