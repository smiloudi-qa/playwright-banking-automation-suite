# 🏦 Banking Domain E2E Automation Framework (Playwright)

[![Banking CI](https://github.com/smiloudi-qa/playwright-banking-automation-suite/actions/workflows/banking-ci.yml/badge.svg)](https://github.com/smiloudi-qa/playwright-banking-automation-suite/actions)
[![Live Report](https://img.shields.io/badge/Report-Playwright%20HTML-blue)](https://smiloudi-qa.github.io/playwright-banking-automation-suite/)

Suite d'automatisation de tests end-to-end (E2E) dédiée aux **règles métier et processus bancaires critiques** (gestion de comptes, virements interbancaires et paiements de créances) avec **Playwright**.

---

## 🎯 Scénarios Métier & Compétences Clés

* **Authentification & Gestion de Session Sécurisée :**
  * Gestion du cycle de connexion bancaire et contournement sécurisé des certificats SSL/TLS d'environnement de test (`ignoreHTTPSErrors`).
* **Synthèse et Audit des Comptes (Account Summary) :**
  * Validation des équilibres financiers et contrôle des soldes actifs (Comptes chèques, épargne, crédit).
* **Virement de Fonds Interbancaire (Funds Transfer) :**
  * Sélection dynamique des comptes source/destination et validation du workflow de confirmation en deux étapes.
* **Paiement de Factures en Ligne (Bill Payment) :**
  * Programmation de règlements de créanciers avec gestion des champs de saisie formatés et masquage des datepickers.
* **Intégration Continue (CI/CD) :**
  * Pipeline automatisé sur GitHub Actions (Node 22, `npm ci`).
  * Déploiement automatique du rapport de test HTML sur GitHub Pages.

---

## 👤 Auteur
**Slaheddine Miloudi**
* QA Automation Engineer | Testeur Vérifié ISTQB
* GitHub : [@smiloudi-qa](https://github.com/smiloudi-qa)