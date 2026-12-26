---
title: "Every Breach Is “Sophisticated”"
subtitle: "How to read a breach statement"
date: 2026-12-27
description: Why breach statements all sound the same, what the common phrases often really mean, and what an honest one looks like.
tags: [cybersecurity, breaches, communication]
---

## 1. The Same Sentence, Everywhere

Alright, grab your popcorn. Let’s talk tech. This time, let’s talk about what companies say after the tech goes wrong.

Here’s a little game. Read these and guess which company wrote them:

- “We recently became aware of a sophisticated cyberattack.”

- “Out of an abundance of caution, we are notifying affected customers.”

- “There is no evidence that any data has been misused.”

- “We take the security and privacy of our customers very seriously.”

Trick question. Almost all of them did.

That last line is so common that a reporter counted it in roughly [a third of the breach notices](https://techcrunch.com/2020/05/19/decoding-data-breach-notice/) filed in California in 2019. At some point, a breach statement stopped being a message and became a template.

Two honest notes before we start. I’m not a lawyer, and this isn’t legal advice. And this post is about the *phrases*, not about calling any company a liar. The first days after a breach are chaos. People often truly don’t know much yet, and they’re writing with lawyers on one side and a regulator’s deadline on the other.

## 2. Why They All Sound the Same

Think about the announcement at an airport when a flight is late: “due to operational reasons.” It’s not false. It just tells you nothing, because the person reading it is protecting the airline as much as informing you.

Breach statements are written under similar pressure:

- **The clock is ticking.** Under GDPR, companies generally have [72 hours](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/) to report a personal data breach to the regulator. US public companies generally have [four business days](https://www.sec.gov/files/33-11216-fact-sheet.pdf) to disclose a cyber incident once they determine it’s “material.”

- **They don’t know yet.** The investigation has barely started. Nobody wants to make a promise that turns out wrong next week.

- **Every word can end up in court.** So the words get softer, longer and vaguer.

Put those together and you get the kit. The phrases are the safest thing to say when you don’t know much and can’t afford to be wrong.

## 3. A Small Dictionary

Here’s how I read the most common lines. Not always, but often enough to be worth knowing.

**“A sophisticated cyberattack.”** Sometimes true. Sometimes it means [“we don’t know yet how they got in”](https://techcrunch.com/2020/05/19/decoding-data-breach-notice/). Plenty of breaches start with a reused password or a server nobody patched. Those don’t sound as good in a press release.

**“Out of an abundance of caution.”** It sounds like a favour. In many places, telling people is simply the law.

**“No evidence of misuse.”** This means the company hasn’t found evidence of misuse yet. That’s different from “it didn’t happen.” The useful follow-up is: how hard did you look, and for how long?

**“Limited, unauthorized access.”** Limited compared to what? Without a number, you can’t tell.

**“A small percentage of our customers.”** If a company knows the number and it’s small, it usually says the number.

**“We took immediate steps.”** Immediate from when? From when they *found* it, which may be weeks after the attacker got in.

**“We discovered a security incident.”** Worth asking who really discovered it. Sometimes [it was a journalist or the attacker](https://techcrunch.com/2020/05/19/decoding-data-breach-notice/) who told them.

This isn’t just my gut feeling. In a 2019 study, researchers at the University of Michigan [analyzed 161 breach notices](https://www.ftc.gov/system/files/documents/public_events/1415032/privacycon2019_yixin_zou.pdf) sent to consumers. 70% used hedge words like “may” or “likely.” About 40% included a “no evidence” claim. Only 14% clearly told the reader that *their* data had been compromised. The typical notice was around 1,575 words long, written at roughly a tenth-grade reading level.

So the message most people get is long, hard to read, and carefully avoids saying the one thing they need to know.

## 4. “Immaterial,” Said a Third of Them

The same habit shows up in documents written for investors.

Two researchers looked at [61 US public companies hit by ransomware](https://tylermoore.utulsa.edu/cose25.pdf) and read years of their annual reports. Nineteen of them, about 31%, called their incident immaterial. Only one clearly said it was material.

Here’s the fun part. Fourteen of the companies put a dollar figure on their losses. The ones that called it “immaterial” reported median losses of \$17.9 million, versus \$44.5 million for the ones that didn’t. That sounds like a big gap, but with a sample this small, it didn’t hold up statistically.

Also: when describing the damage, only 59% of them actually used the word “ransomware.” Every one of them had been hit by, well, ransomware.

## 5. The Silence Spectrum

The phrases are only one part of it. The bigger question is whether a company says anything at all.

I find it helps to think of a ladder:

1.  **Silence.** Nothing is said. In one survey of [more than 400 IT and security professionals](https://www.techtarget.com/searchsecurity/news/365534973/42-of-IT-leaders-told-to-maintain-breach-confidentiality) in the US and Europe, [42% said they’d been told](https://download.bitdef.cz/whitepapers/Bitdefender-2023-Cybersecurity-Assessment_Whitepaper.pdf#page=8) to keep a breach quiet when it should have been reported, and nearly 30% admitted they had. (The survey came from a security company. You know how I feel about [who made the ruler](/posts/business-of-being-scared/).)

2.  **Silent to the public.** The UK’s data regulator reprimanded the country’s tax authority over a [2023 breach affecting 8.5 million people](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/12/hmrc-reprimanded-over-cyber-security-failings/). The regulator was notified, but the [affected individuals weren’t required to be told](https://www.cityam.com/hmrc-defends-decision-not-to-inform-8-5m-people-of-data-breach/).

3.  **The kit.** A statement arrives, full of the phrases from section 3.

4.  **More transparent.** A big insurer said that up to [27.57 million records](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/) may have been exposed through a third-party provider, and broke them down by type of data. It also said it had found no evidence so far that the data had been published or misused. Real numbers, with a careful “so far.”

5.  **Actually useful.** A password manager published a [full root cause analysis](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026): how the attacker got in, the dates, exactly which data was taken, and what it changed afterwards.

Most companies sit somewhere in the middle. Sometimes the first public word about a breach comes from a forum post or a journalist, followed by a denial, followed by the kit.

What I like about the top of the ladder is that it isn’t about having good news. Nobody enjoys explaining how they got breached. They just told people what happened, what was taken, and what they changed.

## 6. What a Good Statement Looks Like

If I ever had to help write one, this is what I’d want in it:

- **Name the thing.** If it’s ransomware, say ransomware.

- **Two dates, not one.** When it started, and when you found it.

- **What data, and how much.** Rough numbers beat “a small percentage.”

- **Who is investigating.** Your own team, or an outside firm?

- **One clear action for readers.** Not eight. The most important one first.

- **When the next update comes.** “We’ll update this page on Friday” buys a lot of trust.

- **“We don’t know yet” is allowed.** Even GDPR lets companies [report to regulators in phases](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/) when they can’t know everything at once.

And here’s a tip for the planners: write the template *before* anything happens. The worst time to decide how honest you want to be is at 2 a.m. with the lawyers already on the call.

## 7. Questions I Ask When I Read One

When a breach statement lands in my inbox, I run through a few questions:

1.  **Did they say how the attacker got in?** If not, is “sophisticated” doing all the work?

2.  **When did it start, not just when did they find it?**

3.  **Is there a number?** For records, for customers, for anything.

4.  **Is it “no evidence” or “no misuse”?** Those are different sentences.

5.  **What should I actually do?** If the answer is buried in paragraph nine, move it to the top of your own list.

## 8. Things I Keep in Mind

- **A soft sentence isn’t always a lie.** Often it’s a team that doesn’t know yet.

- **But vague usually helps the writer more than the reader.**

- **Numbers and dates build trust. Adjectives don’t.**

- **Bad news, told well, is still better than silence.**

## 9. Wrapping Up

So, is every breach sophisticated? Some really are. But when every single one is, the word stops meaning anything.

The companies I end up trusting aren’t the ones that never get hit. They’re the ones that tell me what happened, in plain words, before I have to read about it somewhere else.

> “Getting breached is inevitable. Hiding behind big words is optional.”

## References

- [Decoding a data breach notice](https://techcrunch.com/2020/05/19/decoding-data-breach-notice/), TechCrunch

- [You “Might” Be Affected: An Empirical Analysis of Readability and Usability Issues in Data Breach Notifications](https://www.ftc.gov/system/files/documents/public_events/1415032/privacycon2019_yixin_zou.pdf), Zou, Danino, Sun and Schaub, CHI 2019 (via FTC PrivacyCon)

- [How informative are cybersecurity risk disclosures? Empirical analysis of firms targeted by ransomware](https://tylermoore.utulsa.edu/cose25.pdf), Adams and Moore, Computers & Security

- [General Data Protection Regulation, Article 33](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), EUR-Lex

- [Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure: Fact Sheet](https://www.sec.gov/files/33-11216-fact-sheet.pdf), US SEC

- [2023 Cybersecurity Assessment Report](https://download.bitdef.cz/whitepapers/Bitdefender-2023-Cybersecurity-Assessment_Whitepaper.pdf#page=8), Bitdefender

- [42% of IT leaders told to maintain breach confidentiality](https://www.techtarget.com/searchsecurity/news/365534973/42-of-IT-leaders-told-to-maintain-breach-confidentiality), TechTarget

- [HMRC reprimanded over cyber security failings affecting 8.5 million people](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/12/hmrc-reprimanded-over-cyber-security-failings/), ICO

- [Customer information leak following unauthorized access to a third-party system (second report, in Japanese)](https://www.sompo-japan.co.jp/-/media/SJNK/files/news/2026/20261221_1.pdf#page=2), Sompo Japan

- [Insurance giant warns of breach exposing 27.6 million records](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/), BleepingComputer

- [Security incident: root cause and remediation](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026), 1Password

- [HMRC defends decision not to inform 8.5m people of data breach](https://www.cityam.com/hmrc-defends-decision-not-to-inform-8-5m-people-of-data-breach/), City AM

- [HMRC reprimanded for data breach affecting 8.5mn people](https://www.ft.com/content/4e1eb392-f647-40f2-bf91-380910eba245), Financial Times
