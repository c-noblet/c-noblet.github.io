---
title: "Tracing decisions so AI agents can rely on them"
date: 2026-11-20T10:00:00
tags: ["Tech Show Paris", "AI", "Architecture"]
description: "I attended Tech Show Paris on November 19."
image: /img/posts/en/post-1.png
translation: /fr/blog/posts/tracer-les-decisions
---

I attended Tech Show Paris on November 19. Two sessions tackled the same question from two angles: what can an AI agent rely on to act correctly?

**1. Context includes decisions.** An architecture session started from an observation: organizations model their data, their APIs and their business vocabulary, but rarely their decisions. The speaker proposed ADRs (Architecture Decision Records, formalized by Michael Nygard in 2011), which record the context, the options considered, including rejected ones, and the consequences accepted. The takeaway: keep the reasoning, not just the conclusion, in a repository that both teams and agents can read, whatever the medium (Git, documentation base, wiki).

**2. Delegating in steps.** Another session proposed five levels of autonomy: manual, assisted, orchestrated, intelligent, autonomous. At each level, four criteria to validate before moving up: conformity of the result, reliability over time, repeatability, traceability.

From my notes, two practical consequences: evaluate an agent like any other component (non-regression tests), and don't assume that the sum of local optimizations produces a globally optimal result.

The two approaches meet: without traced decisions, an agent's traceability stays partial.
