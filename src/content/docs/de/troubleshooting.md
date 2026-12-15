---
title: Fehlerbehebung
description: Löse das Problem, wenn ein Server nicht online geht oder eine veröffentlichte Änderung im Spiel nicht erscheint.
sidebar:
  order: 1
sourceHash: 79cd58cddc96
---

## Der Server geht nach dem Verbinden nicht online

Geh diese Ursachen durch. Jede davon hindert das Plugin daran, Theatron zu erreichen.

- **Auf dem Server läuft Paper.** Spigot- und Vanilla-Server können das Plugin nicht laden. Prüfe deine Version anhand der [unterstützten Paper-Versionen](/de/extensions/compatibility/#paper-targets).
- **Das Plugin liegt im Ordner `plugins`**, und du hast den Server nach dem Hinzufügen neu gestartet.
- **Du hast den Befehl ausgeführt**, in der Konsole oder im Spiel als Operator.
- **Der Befehl ist frisch.** Ein Link-Befehl funktioniert 15 Minuten lang. Wähle in Studio **New command** und führe den neuen aus.
- **Der Server erreicht das Internet.** Wenn dein Server hinter einer Firewall steht, erlaube ausgehende Verbindungen auf Port 443 zu `engine.theatronmc.com`.

Wenn ein Server, der schon einmal verbunden war, als **Offline** angezeigt wird, antwortet das Plugin nicht. Starte den Minecraft-Server neu. Studio aktualisiert sich von selbst, sobald sich das Plugin wieder verbindet.

## Eine veröffentlichte Änderung erscheint nicht

- **Prüfe, ob du veröffentlicht hast.** Eine gespeicherte Seite ist ein Entwurf. Siehe [Entwürfe und Veröffentlichen](/de/concepts/drafts-and-publishing/).
- **Prüfe den Status.** Wenn **Publish** **Blocked** anzeigt, behebe zuerst die aufgelisteten Probleme. Wenn dort **Restart needed** steht, starte den Minecraft-Server neu.
- **Prüfe die Auslieferung.** Der Verlauf zeigt, ob eine Veröffentlichung wartet, fehlgeschlagen oder live ist. Wiederhole eine fehlgeschlagene Auslieferung von dort aus.
- **Prüfe, ob der Server online ist.** Ein Server, der offline ist, bekommt die Änderung, sobald er wieder läuft.
- **Prüfe das Ressourcenpaket.** Eine Änderung mit eigenen Texturen braucht ein Paket, und Spieler müssen es annehmen. Verlasse den Server, betrete ihn erneut und nimm das Paket an.
- **Prüfe den Knoten.** Ein Knoten, den dein Server noch nicht ausführen kann, bleibt im Entwurf und lässt sich nicht veröffentlichen. Siehe [woher Knoten kommen](/de/concepts/flow/#woher-knoten-kommen).

## Eine Erweiterung wird nicht geladen

Das betrifft dich, wenn du Erweiterungen installiert hast. Gründe und Lösungen findest du unter [Blockierte Zustände](/de/extensions/lifecycle-and-threading/#blockierte-zustände).

## Immer noch festgesteckt

Frag im [Theatron-Discord](https://discord.gg/theatronmc). Melde ein Sicherheitsproblem privat, wie in der [Sicherheitsrichtlinie](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/SECURITY.md) beschrieben.

Wenn du Theatron auf deinem eigenen Rechner betreibst, lies [Betrieb](/de/self-hosting/operations/).
