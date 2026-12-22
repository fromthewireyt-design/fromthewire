---
title: "Why There Are So Many Vulnerabilities Now, and Where AI Fits In"
date: 2026-12-22
description: CVEs more than doubled in 2026. Here's what's driving the flood, why breaches aren't rising as fast, and the four roles AI plays in the story.
tags: [cybersecurity, vulnerability-management, ai]
---

## 1. What's Behind the Numbers?

Alright, grab your popcorn. Let’s talk tech.

I had to read this one twice.

Last year, about 130 new vulnerabilities got a public ID every single day. This year, it’s closer to 320 a day. By the end of November, 2026 had already passed 107,000, more than double the 48,150 we saw in all of 2025, with a month still to go ([Stingrai, from NVD data](https://www.stingrai.io/blog/cve-statistics-2026)).

Quick vocab before we dive in. A **vulnerability** is a weakness in software that an attacker could abuse. A **CVE** is its public ID number, like a case number, so everyone talks about the same bug. A **breach** is when an attacker actually gets in and gets something valuable out.

So of course I wanted to know three things. Why the explosion? Does it mean more breaches? And where does AI fit, since everyone seems to say “it’s AI”?

The short version I landed on: more software, more people (and machines) hunting bugs, and AI speeding up both sides. But more CVEs doesn’t mean proportionally more breaches. The real danger sits in a small, fast-moving slice. Let me show you what I found.

## 2. The Numbers

![Bar chart of valid CVEs published per year, 2020 to November 2026: 18,322; 20,149; 25,073; 28,816; 39,953; 48,150; and 107,066 in 2026, above a mid-year forecast of about 66,000](/images/cves-per-year-2020-2026.svg)

*Source: NIST NVD CVE 2.0 feeds via Stingrai, downloaded 3 Dec 2026 (2020 to 30 Nov 2026). Forecast: [FIRST mid-year forecast](https://www.first.org/newsroom/releases/20260615).*

From 2020 to 2025, the yearly count grew by somewhere between 10% and 39% a year. Steady, a bit scary, but predictable. Then 2026 blew past even the mid-year forecast, and it isn’t over yet.

## 3. Why There Are More Vulnerabilities

What surprised me is that “more vulnerabilities” is partly about more bugs and partly about better counting. Here are the pieces I found.

**There’s simply more software.** Every app, plugin, smart device and cloud service is more code, and more code means more bugs. Trend Micro points out that the number of distinct products with tracked vulnerabilities has grown massively, and that includes code written by AI ([Trend Micro](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html)).

**More people are allowed to hand out CVE IDs.** It’s not one central office anymore. Lots of organizations, including big software projects, now assign IDs to their own bugs. The Linux kernel team, for example, assigns a CVE to almost any fix that might matter for security, just to be safe. That alone produced over 10,000 CVEs by the end of November 2026 ([Stingrai](https://www.stingrai.io/blog/cve-statistics-2026)).

**Old bugs are finally getting cataloged.** Open-source advisories on GitHub jumped by roughly 449% in a year, and a backlog of previously unnumbered bugs is being worked through ([Trend Micro](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html)).

**And there’s a new kind of bug hunter.** AI tools that can scan code and find flaws on their own started showing up in a big way in 2026. More on that in section 5, because it’s the biggest piece of this year’s jump.

So the pile is real, but it’s not all equally scary. A good chunk of the growth is the world getting better at writing things down.

## 4. More Vulnerabilities, More Breaches?

This is where it gets interesting, because the answer is “yes, but not the way you’d think.”

**Exploiting bugs is now the number one way in.** Verizon’s 2026 Data Breach Investigations Report found that vulnerability exploitation accounted for 31% of breaches, up from 20% the year before. That’s the first time in the report’s 19-year history that it beat stolen passwords ([Verizon DBIR](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12)). And that data only runs to late 2025, before this year’s surge.

**Attackers are getting faster.** Mandiant estimates the average time to exploit has dropped to around minus 7 days, meaning attacks often start before a fix even exists ([Google Cloud, M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026)). Yes, negative. That one took me a minute to process.

**But the dangerous slice is small.** Here’s the twist. [VulnCheck](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026), a vulnerability intelligence company, found that the ratio of known exploited vulnerabilities to newly published CVEs fell from 2.7% in late 2023 to 1.4% in the first half of 2026. Another study that looked at cyber insurance claims found that newly exploited bugs tied to real financial losses only crept up from 62 in 2023 to 77 in 2025 ([Help Net Security](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026)). The flood of CVEs is real. Insurance data hasn't shown a comparable surge in costly attacks, at least not yet.

**The targets are predictable.** The bugs that cost companies money cluster around VPNs and firewalls, business apps and web servers, and file-transfer and remote-management tools ([Help Net Security](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026)). In other words, the stuff that faces the internet.

So here’s my takeaway: the big number makes headlines, but speed is what hurts. Attackers keep getting faster at finding the handful of bugs worth hitting.

## 5. Where AI Fits In

This is the part I find most fascinating. AI shows up in this story in four different roles, and they pull in different directions.

### AI as the bug hunter

In April 2026, AI labs started giving trusted partners access to models built to find vulnerabilities on their own. [Epoch AI](https://epoch.ai/data/cve)’s data shows monthly CVE reports climbing from around 4,300 in January to over 17,000 in November. Anthropic said its Claude Mythos Preview had helped identify more than ten thousand high- or critical-severity bugs by late May, and OpenAI launched a similar trusted-partner program for its cyber-focused model ([Anthropic](https://www.anthropic.com/news/glasswing-initial-update), [OpenAI](https://openai.com/index/scaling-trusted-access-for-cyber-defense/)).

The good news: AI gives defenders a chance to find and fix these bugs before attackers do. The not-so-good news: someone still has to sort, score, and patch all of them, and the humans haven’t doubled.

### AI as the code writer

AI now writes a lot of the code we ship. According to [Veracode](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), it accounts for roughly half of committed code in teams using AI coding tools. Its [latest tests](https://www.veracode.com/blog/fall-2026-genai-code-security) found that 38% of AI coding tasks produced vulnerable code, down from 44%. Better, yes. But does safer code mean less security work when we're generating so much more of it?

### AI as the attacker’s assistant

Google’s threat intelligence team suggests attackers may be using AI to study patches and disclosures and build exploits faster ([Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era)). Interestingly, [Verizon](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12) found that less than 2.5% of the AI-assisted malware activity it observed involved uncommon techniques. So it’s less “evil genius” and more “tireless intern.”

### AI as the new target

AI tools are software too, so they have bugs. [Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story), a cybersecurity company, estimated that 1,418 AI-specific CVEs were published in 2025, roughly 3% of that year's total. At least 13 AI-related bugs landed on CISA’s list of exploited vulnerabilities.

What I love about this picture is the irony. The same technology is making the haystack bigger and building better magnets to find the needles.

## 6. Things I Keep in Mind

After digging through all this, a few ideas stuck with me:

- **A CVE count isn’t a risk count.** A bigger number partly means better counting. The question that matters is which of these bugs affect what you actually run.

- **The scary slice is small, but it’s fast.** Few vulnerabilities are known to be exploited, and some are hit before a fix even exists.

- **Internet-facing gear is where the action is.** VPNs, firewalls, file-transfer tools and web apps keep showing up in both breach reports and insurance claims.

- **Old bugs still bite.** Zafran found that 81% of the bugs first exploited in 2025 had been disclosed before 2025 ([Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story)). Not everything dangerous is brand new.

## 7. Wrapping Up

So, why are there so many vulnerabilities now? Because there’s more software, more organizations writing bugs down, and a new generation of AI bug hunters working around the clock. Why are there more breaches? Because attackers have gotten very good at going after the small set of bugs that matter, on the systems that face the internet, faster than most of us can patch.

The part I can’t stop thinking about is that AI is on both sides of that race at the same time. How it plays out probably depends on who uses it better, and faster.

I don't manage vulnerability queues myself, so I'd love to hear what this looks like from the people who do.

> “More bugs found isn’t bad news by itself. Bugs found by the wrong people first is.”

## Going Deeper: For the Practitioners

Some extra detail for anyone who wants more than the main story.

### Counting caveats

- Totals differ by source. NVD-based counts put 2025 at 48,150 ([Stingrai](https://www.stingrai.io/blog/cve-statistics-2026)), while Zafran counted 46,407 ([Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story)). Differences come from date fields, rejected records and cut-off dates.

- The FIRST mid-year forecast expected around 66,000 CVEs for 2026 ([FIRST](https://www.first.org/newsroom/releases/20260615)). Reality ran far past it.

- NVD enrichment hasn't kept pace. Of 107,066 valid CVEs published through November 2026, 58.3% were either deliberately deferred or still awaiting analysis ([Stingrai](https://www.stingrai.io/blog/cve-statistics-2026)). Many new records arrive without a severity score or product data.

- Severity is drifting down as volume rises. Critical CVEs fell from 12.8% to 7.4% of the total in 2025, possibly partly due to CVSS 4.0 ([Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story)).

### Exploitation numbers

- Google’s threat intelligence team counted 141 exploited flaws from January to August 2026, versus 127 in all of 2025. Exploited zero-days only rose from 8 to 11 a month, which points to attackers leaning on already-disclosed bugs ([Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era)).

- VulnCheck found the median time from a CVE’s publication to its addition to their exploited list dropped from 120 days in 2025 to 80 days in the first half of 2026 ([VulnCheck](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026)).

- Edge and security appliances made up 14% of exploited vulnerabilities from January to August 2026, two-thirds of them high or critical ([Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era)).

- Mandiant’s M-Trends 2026 lists exploits as the most common initial infection vector for the sixth year in a row, at 32% of intrusions ([Google Cloud](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026)).

- 32% of newly exploited CVEs in 2025 were hit before disclosure or within 24 hours of it ([Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story)).

### Patching speed and losses

[Root Evidence](https://rootevidence.com/news/root-evidence-research-links-625-vulnerabilities-to-financial-loss/)’s insurance-based study found that, across 217 loss-linked CVEs patched between 2021 and late 2024, patching within a week would have beaten the first recorded attack a little more than half the time, while waiting 90 days would have done so less than a third of the time. Caveats: the data covers roughly 20% of US cyber insurance claims, and the company has a stake in its own prioritization method ([Help Net Security](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026)).

### AI and the attack surface

Zafran’s estimate of 1,418 AI-specific CVEs in 2025 is likely an undercount, since many AI vulnerabilities never receive a CVE ID and classification remains incomplete ([Zafran](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story)). [Verizon](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds) also identified shadow AI as the third most common non-malicious data leakage activity in its dataset.

## References

- [CVE Statistics 2026: CVEs per Year, NVD Backlog, CVSS Severity and CNAs](https://www.stingrai.io/blog/cve-statistics-2026), Stingrai, 3 December 2026

- [CVE explorer](https://epoch.ai/data/cve?view=graph), Epoch AI, updated December 2026

- [Volume Is Not Risk: Making Sense of the Vulnpocalypse](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html), Trend Micro, 21 July 2026

- [The 2025 Spike in Vulnerabilities Isn’t the Full Story](https://www.zafran.io/resources/the-2025-spike-in-vulnerabilities-isnt-the-full-story), Zafran

- [2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/T6c9/reports/2026-dbir-data-breach-investigations-report.pdf#page=12), Verizon, 19 May 2026

- [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026), Google Cloud / Mandiant

- [Vulnerability Discovery and Exploitation Trends in the AI Era](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era), Google Threat Intelligence Group, 30 September 2026

- [CVEs have doubled this year, but the Vulnpocalypse hasn’t arrived](https://helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026), Help Net Security, 17 December 2026

- [2026 GenAI Code Security Report](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk), Veracode, 28 July 2026

- [FIRST Mid-Year Vulnerability Forecast](https://www.first.org/newsroom/releases/20260615), FIRST, 15 June 2026

- [VulnCheck State of Exploitation 1H-2026](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026), VulnCheck

- [Root Evidence Research Links 625 Vulnerabilities to Financial Loss](https://rootevidence.com/news/root-evidence-research-links-625-vulnerabilities-to-financial-loss/), Root Evidence, 16 December 2026

- [Fall 2026 GenAI Code Security Update](https://www.veracode.com/blog/fall-2026-genai-code-security), Veracode, October 2026

- [Project Glasswing: An initial update](https://www.anthropic.com/news/glasswing-initial-update), Anthropic, 22 May 2026

- [Trusted access for the next era of cyber defense](https://openai.com/index/scaling-trusted-access-for-cyber-defense/), OpenAI, 14 April 2026
