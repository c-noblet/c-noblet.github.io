---
title: "Tracer les décisions pour que les agents IA puissent s'y appuyer"
date: 2026-11-20T10:00:00
tags: ["Tech Show Paris", "IA", "Architecture"]
description: "J'ai assisté au Tech Show Paris le 19 novembre."
image: /img/posts/fr/post-1.png
translation: /en/blog/posts/tracing-decisions
---

J'ai assisté au Tech Show Paris le 19 novembre. Deux sessions ont abordé la même question sous deux angles : sur quoi un agent IA peut-il s'appuyer pour agir correctement ?

**1. Le contexte inclut les décisions.** Une session d'architecture est partie d'un constat : les organisations modélisent leurs données, leurs API et leur vocabulaire métier, rarement leurs décisions. L'intervenant a proposé les ADR (Architecture Decision Records, formalisés par Michael Nygard en 2011), qui consignent le contexte, les options envisagées, y compris refusées, et les conséquences acceptées. L'idée à retenir : conserver le raisonnement, pas seulement la conclusion, dans un référentiel lisible par les équipes et par les agents, quel que soit le support (Git, base documentaire, wiki).

**2. Déléguer par paliers.** Une autre session proposait cinq niveaux d'autonomie : manuel, assisté, orchestré, intelligent, autonome. À chaque niveau, quatre critères à valider avant de monter : conformité du résultat, fiabilité dans le temps, répétabilité, traçabilité.

D'après mes notes, deux conséquences pratiques : évaluer un agent comme un composant (tests de non-régression), et ne pas supposer que la somme d'optimisations locales produit un résultat global optimal.

Ces deux approches se rejoignent : sans décisions tracées, la traçabilité d'un agent reste partielle.
