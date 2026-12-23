---
title: "The Locks Aren't Broken. But Someone Just Found the Blueprints."
date: 2026-12-23
description: AI just found weaknesses in the math that protects the internet. Here's what happened, why post-quantum cryptography suddenly matters, and where to start without panicking.
tags: [cybersecurity, cryptography, ai]
---

## 1. A New Question in the Room

Alright, grab your popcorn. Let’s talk tech.

For years, “quantum” was the word that came up near the end of a meeting with security teams. Something for the 2030s. Interesting, but not urgent.

That changed this month.

In early December, the US National Security Agency told the people running America’s most sensitive systems to [“immediately accelerate”](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) their move to post-quantum cryptography. This time, the urgency came from AI, not a quantum breakthrough.

Now the question I hear is much more direct: “Do we need to do something about this? Now?”

So I did my homework. Here’s the short version: the locks that protect the internet aren’t broken. But someone just found the blueprints. And that’s a very good reason to start planning new locks.

## 2. So What Happened?

Here’s the story in plain words.

While testing AI models that aren’t public yet, researchers at OpenAI and Anthropic separately found weaknesses in some of the math that protects the internet. Their [joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography/) says those weaknesses have always been there. Nobody had spotted them before.

They reported it to the US government. The government then said two things at once:

- These findings are [not an immediate, widespread threat](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf).

- But everyone should speed up the move to newer, safer encryption.

The details? Still secret. No one has said exactly which algorithms are affected, or how. That’s on purpose, so attackers don’t get a free head start.

But the ripples are already real. Starting [March 15, 2027](https://blog.google/security/keeping-https-connections-safe-in-chrome/), Chrome plans to stop trusting certificates that rely on public certificate authorities using ECDSA P-256 keys. Websites on those chains will need new certificates, or visitors will see a big warning page.

Hence the title. The locks still work. But someone found the blueprints, and that changes how long we should keep using them.

## 3. Locks, Keys and Quantum in 60 Seconds

Let me explain the locks first.

Every time you see that little padlock in your browser, your device and the website agree on a secret key, without anyone listening being able to work it out. The tricks behind that, with names like RSA and elliptic curves, rely on math puzzles that are ridiculously hard for normal computers. Think millions of years hard.

A big enough **quantum computer** could solve some of those puzzles fast. Nobody has built one that can do it yet. But the day it happens even has a name: Q-day.

**Post-quantum cryptography**, or PQC, is the fix. It’s a new set of locks built on different math puzzles, ones that quantum computers aren’t good at. The [new standards are already published](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography), and OpenAI and Anthropic say the weaknesses they found [don’t affect them](https://openai.com/index/joint-statement-recent-advances-cryptography/).

So the plan was always to swap the old locks for new ones before Q-day. What changed in December is the feeling that we have less time than we thought.

## 4. Harvest Now, Decrypt Later

This is the part that makes PQC urgent, even before Q-day.

Imagine someone sneaks a photocopy of your locked diary today. They can’t read it. Not yet. But they keep the copy in a drawer and wait for the day they get a key.

That’s “harvest now, decrypt later.” Attackers grab encrypted data today and store it, betting they’ll be able to unlock it in the future. And according to the NSA, adversaries are [already doing exactly that](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/).

So the real question isn’t “when will the locks break?” It’s “how long does my secret need to stay secret?”

- Today’s lunch order? Nobody cares in five years.

- Health records, bank data, contracts, trade secrets, government files? Those might still matter in ten or twenty years.

If your data needs to stay private longer than the old locks will last, the clock is already ticking.

## 5. Should We Panic?

Same answer I gave about [AI hacking tools](/posts/artex-ai-hacking-agents/): be alert, not scared.

**The officials are calm.** The US government’s own statement says these findings are [not an immediate, widespread threat](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf). Even the companies that found the weaknesses say the same thing.

**You might already be using the new locks.** Big parts of the internet started switching years ago. By December 2026, [73%](https://blog.cloudflare.com/project-quantum-leap/) of browser connections to Cloudflare were already protected by post-quantum encryption. Your browser may be doing it right now without you noticing.

**The big players are speeding up, not freaking out.** Cloudflare plans to be [fully post-quantum by the end of 2027](https://blog.cloudflare.com/project-quantum-leap/), two years earlier than its earlier plan. OpenAI and Anthropic moved their own migrations up to the [first half of 2027](https://openai.com/index/joint-statement-recent-advances-cryptography/).

**But the deadlines are real.** US federal agencies have to move their most critical systems’ key exchange to the new locks by [the end of 2030](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/), and digital signatures by the end of 2031. Big organizations usually take years to swap anything this deep. So “no need to panic” doesn’t mean “no need to start.”

## 6. So What Do We Actually Do?

Quick note first. I don’t want to oversimplify this. Moving to new encryption is a big, multi-year project, and every environment is different. But when security teams ask me where to start, this is roughly what I share.

The [NSA’s own advice](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) boils down to a few moves: find everything that uses the old locks, check whether your vendors are ready, plan to replace gear that can’t be upgraded, and make sure locks can be swapped easily. Here’s how I’d put it in everyday terms.

### 1. Find every lock you use

In [my Artex post](/posts/artex-ai-hacking-agents/), step one was “know every door you have.” Here it’s the same idea: know every lock. Websites, VPNs, apps, devices, backups, anything that encrypts or signs something. You can’t replace locks you don’t know you have.

### 2. Start where it hurts most

Don’t try to swap everything at once. Like I wrote in [my post on SSVC, EPSS and KEV](/posts/ssvc-epss-kev/), prioritize. Start with data that must stay secret for years, and systems that face the internet.

### 3. Grab the easy win

Here’s the good news. For a lot of websites and services, turning on the new kind of key exchange is often just a software update and a setting. That alone protects your traffic from “harvest now, decrypt later.”

### 4. Plan the slow part

Certificates and digital signatures take longer to change, because they involve outside parties and older devices. A practical first step: check whether your website certificates rely on the issuers Chrome will stop trusting on [March 15, 2027](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

### 5. Check the locks you already bought

This one again, because it matters. Your firewalls, VPNs, servers and cloud services all use encryption. Ask your vendors when they support the new standards, keep their software updated, and plan for gear that will never get the upgrade.

### 6. Make your locks easy to swap

This won’t be the last time the rules change. The goal is to set things up so that swapping a lock next time is a routine change, not a year-long project. People in the field call this “crypto-agility.”

## 7. Things I Keep in Mind

- **The details are still secret.** Be careful with anyone who claims to know exactly what broke.

- **Watch out for “quantum-proof” magic.** Headlines like this bring sales pitches. The real fix is boring: inventory, priorities, updates.

- **AI keeps showing up on both sides.** In [an earlier post](/posts/vulnerabilities-and-ai/), AI was finding bugs in code. Now it’s finding weaknesses in math. Same story, deeper level.

- **It’s a marathon.** The point isn’t to finish this month. It’s to start, and keep going.

## 8. Wrapping Up

The internet’s locks didn’t break this month. What changed is that we learned they have weaknesses nobody had spotted, found by AI, and that someone out there might already be collecting locked boxes to open later.

That’s not a reason to panic. It’s a reason to stop treating post-quantum as a 2030s problem. Find your locks. Protect the long-lived secrets first. Grab the easy wins. Ask your vendors the hard questions.

If you’re already working on this in your team, I’d love to hear where you started and what surprised you.

> “The locks still work. It’s just a good time to start changing them.”

## References

- [Joint statement from OpenAI and Anthropic on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/), OpenAI and Anthropic

- [Keeping HTTPS connections safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/), Google

- [Project Quantum Leap: Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap/), Cloudflare


- [NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), NSA

- [NIST Report Provides Guidelines for Transition to Post-Quantum Cryptography Standards](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography), NIST

- [Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf), ONCD, NSA and CISA

- [NIST Statement on Implications of Recent Research on Cryptographic Security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security), NIST

- [Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography), NIST

- [Securing the Nation Against Advanced Cryptographic Attacks](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/), The White House
