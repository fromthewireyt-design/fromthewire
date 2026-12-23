---
title: "Why There Are So Many Vulnerabilities Now, and Where AI Fits In"
date: 2026-12-22
description: CVEs more than doubled in 2026. Here's what's driving the flood, why breaches aren't rising as fast, and the four roles AI plays in the story.
tags: [cybersecurity, vulnerability-management, ai]
---

## 1. The Pile That Keeps Growing

Alright, grab your popcorn. Let’s talk tech.

When I sit down with security teams, there’s a sigh I hear a lot: “The list just keeps getting longer.” Planners feel it in their budgets. Ops teams feel it in their patch queues.

So I went and looked at the numbers. I had to read them twice.

Last year, about 130 new vulnerabilities got a public ID every day. This year, it’s closer to 320 a day. That’s like your inbox more than doubling overnight, and staying that way.

Quick vocab:

- A **vulnerability** is a weakness in software that an attacker could abuse.
- A **CVE** is its public ID number, like a case number.
- A **breach** is when an attacker actually gets in and takes something valuable.

I wanted to know three things. Why the explosion? Does it mean more breaches? And where does AI fit, since everyone seems to say “it’s AI”?

Short version: more software, more bug hunters (human and machine), and AI speeding up both sides. But more bugs doesn’t mean the same jump in breaches. The real danger is a small, fast-moving slice.

## 2. The Numbers

![Bar chart of valid CVEs published per year, 2020 to November 2026: 18,322; 20,149; 25,073; 28,816; 39,953; 48,150; and 107,066 in 2026, above a mid-year forecast of about 66,000](/images/cves-per-year-2020-2026.svg)

*Source: NIST NVD CVE 2.0 feeds via Stingrai, 2020 to 30 November. Forecast: [FIRST mid-year forecast](https://www.first.org/newsroom/releases/20260615).*

For years, the count grew steadily. Then 2026 blew past even the experts’ forecast. And the year isn’t over yet.

## 3. Why So Many?

Here’s what surprised me. “More vulnerabilities” is partly about more bugs, and partly about better counting.

**There’s simply more software.** More apps, more smart devices, more cloud services. More houses means more doors to check. And [a lot of new code](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html) is now written by AI.

**More people can hand out IDs.** It’s not one central office anymore. Lots of organizations now number their own bugs. The Linux team, for example, gives an ID to almost any fix that might matter for security, just to be safe. That alone added [over 10,000](https://www.stingrai.io/blog/cve-statistics-2026) this year. Think of it as more referees on the field. More fouls get called.

**Old bugs are finally getting filed.** A big backlog of older open-source bugs is [finally being numbered](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html). Like cleaning out the garage and finding stuff that was always there.

**And there’s a new kind of bug hunter.** AI tools that find flaws on their own showed up in a big way in 2026. More on that in section 5.

So the pile is real, but not all of it is equally scary. A good chunk is the world getting better at writing things down.

## 4. More Bugs, More Breaches?

Yes. But not the way you’d think.

**Bugs are now the top way in.** For the first time in 19 years, exploiting a bug beat stolen passwords as the most common way attackers break in, according to [Verizon’s yearly breach report](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12).

**Attackers are fast.** Very fast. On average, attacks now often start [before a fix even exists](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026). That one took me a minute to process.

**But the dangerous slice is small.** Here’s the twist. Only about [1 in 70 new bugs](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026) gets confirmed as used in real attacks. And insurance data hasn’t shown [a matching jump](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026) in costly attacks, at least not yet.

**And the targets are predictable.** The bugs that cost companies money keep showing up in the same places: VPNs, firewalls, web apps, file-transfer tools. In other words, [the stuff that faces the internet](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026).

So here’s my takeaway: the big number makes headlines, but speed is what hurts. Attackers keep getting faster at finding the handful of bugs worth hitting.

## 5. Where AI Fits In

This is the part I find most fascinating. AI plays four different roles in this story, and they pull in different directions.

### AI as the bug hunter

In April 2026, AI labs started giving trusted partners models that can find vulnerabilities on their own. Monthly bug reports [roughly quadrupled](https://epoch.ai/data/cve) between January and November. Both [Anthropic](https://www.anthropic.com/news/glasswing-initial-update) and [OpenAI](https://openai.com/index/scaling-trusted-access-for-cyber-defense/) run programs like this.

Good news: defenders get a chance to find and fix bugs before attackers do. Not-so-good news: someone still has to sort and patch all of them. And the humans haven’t doubled.

### AI as the code writer

AI now writes [about half the code](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk) in teams that use it. And in tests, [roughly 4 in 10](https://www.veracode.com/blog/fall-2026-genai-code-security) AI coding tasks still produced code with a security flaw. That’s getting better. But a little safer times a lot more code can still mean more bugs.

### AI as the attacker’s assistant

Attackers may be using AI to [study fixes and build attacks faster](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era). But so far, AI mostly helps them do [the same old tricks](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12), just quicker. Less evil genius, more tireless intern.

### AI as the new target

AI tools are software too, so they have bugs of their own. [More than a thousand](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story) got IDs last year, and some are already being used in real attacks.

What I love is the irony. The same technology is making the haystack bigger and building better magnets to find the needles.

## 6. Things I Keep in Mind

- **A bug count isn’t a risk count.** What matters is which bugs affect what you actually run.
- **The scary slice is small, but fast.** Few bugs get attacked, and some get hit before there’s a fix.
- **Internet-facing gear is where the action is.** VPNs, firewalls, web apps.
- **Old bugs still bite.** [Most bugs](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story) first attacked last year had been public since before that year.

## 7. Wrapping Up

So why are there so many vulnerabilities now? More software, more people writing bugs down, and AI bug hunters working around the clock.

And why does it hurt? Because attackers have gotten very good at hitting the few bugs that matter, on the systems that face the internet, faster than most of us can patch.

The part I can’t stop thinking about is that AI is on both sides of that race at the same time. How it plays out probably depends on who uses it better, and faster.

I don’t manage vulnerability queues myself, and I don’t want to oversimplify a messy picture. This is just my read, and it’s what I share when security teams ask me about it. If you live in those queues every day, I’d love to hear what you’re seeing.

> “More bugs found isn’t bad news by itself. Bugs found by the wrong people first is.”

## References

- [CVE Statistics 2026: CVEs per Year, NVD Backlog, CVSS Severity and CNAs](https://www.stingrai.io/blog/cve-statistics-2026), Stingrai
- [CVE explorer](https://epoch.ai/data/cve?view=graph), Epoch AI
- [Volume Is Not Risk: Making Sense of the Vulnpocalypse](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html), Trend Micro
- [The 2025 Spike in Vulnerabilities Isn’t the Full Story](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story), Zafran
- [2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12), Verizon
- [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026), Google Cloud / Mandiant
- [Vulnerability Discovery and Exploitation Trends in the AI Era](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era), Google Threat Intelligence Group
- [CVEs have doubled this year, but the Vulnpocalypse hasn’t arrived](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026), Help Net Security
- [2026 GenAI Code Security Report](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), Veracode
- [FIRST Mid-Year Vulnerability Forecast](https://www.first.org/newsroom/releases/20260615), FIRST
- [VulnCheck State of Exploitation 1H-2026](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026), VulnCheck
- [Root Evidence Research Links 625 Vulnerabilities to Financial Loss](https://rootevidence.com/news/root-evidence-research-links-625-vulnerabilities-to-financial-loss/), Root Evidence
- [Fall 2026 GenAI Code Security Update](https://www.veracode.com/blog/fall-2026-genai-code-security), Veracode
- [Project Glasswing: An initial update](https://www.anthropic.com/news/glasswing-initial-update), Anthropic
- [Trusted access for the next era of cyber defense](https://openai.com/index/scaling-trusted-access-for-cyber-defense/), OpenAI
