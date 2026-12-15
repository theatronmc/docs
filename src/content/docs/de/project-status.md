---
title: Release-Status
description: Was die Community preview enthält, was du auf deinem Rechner betreiben kannst und welche Lizenz den ursprünglichen Theatron-Code abdeckt.
sidebar:
  order: 1
sourceHash: 5945b757a612
---

Die [Community preview](https://github.com/theatronmc/theatron) ist der öffentliche Theatron-Quellcode. Sie enthält Studio, die Engine, das Paper-Plugin, einen Ressourcenpaket-Compiler und den Worker. Studio und das Plugin sind die beiden Teile, die [So funktioniert Theatron](/de/how-it-works/) beschreibt.

## Was du betreiben kannst

- **Nur den Editor.** [Führe Studio lokal aus](/de/self-hosting/install/), um den Editor zu erkunden und eine Änderung zu testen, ohne Minecraft auszuführen. Du brauchst kein gehostetes Konto.
- **Eine spielbare Testwelt.** [Verbinde Paper](/de/self-hosting/linking-servers/), um das Plugin und einen lokalen Paper-1.21.4-Server hinzuzufügen, veröffentliche dann eine Willkommensnachricht und sieh sie im Spiel.

## Lokal halten

Der Beispielserver nutzt Offline-Authentifizierung, und jeder auf deinem Computer kann beitreten. Behalte die Preview auf deinem eigenen Rechner, nutze Beispieldaten und leite den Port des Servers niemals weiter. Für öffentliche Server hat das [gehostete Produkt](https://www.theatronmc.com/) ein eigenes Setup.

## Lizenz

Der ursprüngliche Community-Code steht unter [AGPL-3.0-only](https://github.com/theatronmc/theatron/blob/main/LICENSE). Die [Hinweise](https://github.com/theatronmc/theatron/blob/main/NOTICES.md) beschreiben Materialien Dritter und das Branding.

Erweiterungen sind davon getrennt. Das SDK und sein Gradle-Plugin sind Apache-2.0-Quellen, und du kannst deine eigene Erweiterung unter der Lizenz deiner Wahl veröffentlichen. Lies [Provider und Lizenzen](/de/extensions/providers-and-licensing/#lizenzen) für die Details.

## Weiter

- [Was ist Theatron](/de/what-is-theatron/) definiert das Produkt auf einer Seite.
- [Community preview](/de/self-hosting/overview/) hilft dir, ein lokales Setup zu wählen.
