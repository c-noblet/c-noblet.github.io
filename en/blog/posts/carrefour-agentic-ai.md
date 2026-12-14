---
title: "Carrefour's experience with agentic AI across the software lifecycle"
date: 2026-11-20T11:00:00
tags: ["Tech Show Paris", "AI", "Agents"]
description: "Among the Tech Show Paris sessions, Carrefour's talk on its software lifecycle was one of the most concrete."
image: /img/posts/en/post-2.png
translation: /fr/blog/posts/retour-carrefour-ia-agentique
---

Among the Tech Show Paris sessions, Carrefour's talk on its software lifecycle was one of the most concrete. A summary of what was presented, with the caveats the speakers themselves displayed.

**Product framing.** DF Assist, an agent orchestrator that supports product teams, from strategy to post-production follow-up, using each team's context (documents, decisions, tools such as Jira, Confluence, GitLab). Built in-house to keep control of models, platforms and data. Figures presented: more than 200 weekly active users across 8 Digital Factories; a gain of half a day to one day per week per PM and 15 to 25% less cycle time, both labeled as Q3 2026 estimates. One user story in three is still reworked by a human.

**Development standards.** Reusable "skills" apply the standards (version upgrades, tests, security, design system, accessibility). A caveat from the team: on stacks that recent models already master, a dedicated skill can slow the agent down.

**Code review.** Each merge request goes through GitLab Duo, then through a custom agent (checking the commit actually tested in CI, Sonar coverage and Quality Gate, data dictionary, defects ranked P0 to P3), before the human review. Announced next: automatic fixes and automatic merges when tests and CI are green.

**Data support.** An investigation agent on the data platform: 22,790 cumulative questions, 61 active users, a 51% reduction in incident resolution time between June and September 2026. The slide states that the share attributable to the agent remains to be measured. Write actions require approval, production is read-only, and every tool call is logged.

Takeaways: the gains are presented as estimates, humans still validate a significant share of the work, and the safeguards are built into the architecture.
