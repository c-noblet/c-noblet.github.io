---
title: "Retour d'expérience Carrefour sur l'IA agentique dans le cycle logiciel"
date: 2026-11-20T11:00:00
tags: ["Tech Show Paris", "IA", "Agents"]
description: "Parmi les sessions du Tech Show Paris, le retour de Carrefour sur son cycle de vie logiciel était l'un des plus concrets."
image: /img/posts/fr/post-2.png
translation: /en/blog/posts/carrefour-agentic-ai
---

Parmi les sessions du Tech Show Paris, le retour de Carrefour sur son cycle de vie logiciel était l'un des plus concrets. Résumé de ce qui a été présenté, avec les réserves que les intervenants ont eux-mêmes affichées.

**Cadrage produit.** DF Assist, un orchestrateur d'agents qui accompagne les équipes produit, de la stratégie au suivi post-production, à partir du contexte de chaque équipe (documents, décisions, outils comme Jira, Confluence, GitLab). Outil développé en interne pour garder la maîtrise des modèles, des plateformes et des données. Chiffres présentés : plus de 200 utilisateurs actifs par semaine dans 8 Digital Factories ; un gain de ½ à 1 jour par semaine et par PM et 15 à 25 % de cycle time en moins, indiqués comme des estimations du T3 2026. Une user story sur trois reste retravaillée par un humain.

**Standards de développement.** Des « skills » réutilisables appliquent les standards (montées de version, tests, sécurité, design system, accessibilité). Point de vigilance donné par l'équipe : sur des stacks que les modèles récents maîtrisent déjà, un skill dédié peut ralentir l'agent.

**Revue de code.** Chaque merge request passe par GitLab Duo, puis par un agent personnalisé (vérification du commit réellement testé en CI, couverture et Quality Gate Sonar, dictionnaire de données, défauts classés de P0 à P3), avant la revue humaine. La suite annoncée : correction automatique et fusion automatique sous condition de tests et de CI au vert.

**Support data.** Un agent d'investigation sur la plateforme data : 22 790 questions cumulées, 61 utilisateurs actifs, délai de résolution des incidents réduit de 51 % entre juin et septembre 2026. La slide précise que la part attribuable à l'agent reste à mesurer. Les actions d'écriture sont soumises à approbation, la production est en lecture seule et chaque appel d'outil est journalisé.

À retenir : les gains sont annoncés comme des estimations, l'humain valide encore une part importante du travail, et les garde-fous sont conçus dans l'architecture.
