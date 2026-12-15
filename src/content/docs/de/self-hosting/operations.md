---
title: Neustart und Wiederherstellung
description: Öffne die Vorschau wieder, setze das lokale Owner-Passwort zurück und prüfe die Paper-Abhängigkeiten.
verifiedAgainst: 99b5ae6
sidebar:
  order: 5
sourceHash: 3f7b9bbd6efb
---

## Stoppen und neu starten

Tippe `stop` in die Paper-Konsole und warte, bis der Server heruntergefahren ist. Drücke Strg+C im Terminal, in dem Studio läuft. Führe `bun run dev:stop` im Hauptverzeichnis des Checkouts aus. Behalte die Volumes und das `.local`-Verzeichnis.

Für eine Sitzung nur mit dem Editor nutze `bun run dev`. Für einen verbundenen Server nutze `bun run dev:packs` und starte `bun run paper` in einem zweiten Terminal. Baue das Plugin neu, nachdem du seinen Code geändert hast. Führe `bun run paper:flow` aus, nachdem du die Beispielerweiterungen neu gebaut hast. Geänderte Bytes einer Erweiterung brauchen eine neue Version.

## Den Owner wiederherstellen

Probiere zuerst das Passwort in `.local/owner`. Brauchst du ein neues, stoppe die API und Studio. Führe im selben Checkout `bun run owner:recover` aus. Das hebt die Sperre des lokalen Owners auf und ersetzt die Passwortdatei. Starte Studio neu und melde dich erneut an.

Wird der Vorgang unterbrochen, bewahre `.local/owner.next` privat auf, bevor du es erneut versuchst. Sie kann das neue Passwort enthalten. Folge dem [Wiederherstellungsverfahren](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#recover-the-local-owner). Die Passwortwiederherstellung kann eine verlorene Datenbank nicht wiederherstellen.

## Einen fehlgeschlagenen Download prüfen

Wiederhole `bun run paper:fetch` nach einer Netzwerkunterbrechung. Besteht eine lokale Datei die Verifizierung nicht, verschiebe die abweichende Datei, bevor du es erneut versuchst. Lass die Prüfsummen an ihrem Platz.

## Weiter

- [Lokale Dienste](/de/self-hosting/configuration/) listet die Ports und den Befehl auf, der jeden Dienst startet.
- [Paper verbinden](/de/self-hosting/linking-servers/) führt durch das Setup eines verbundenen lokalen Servers.
- [Fehlerbehebung](/de/troubleshooting/) behandelt eine veröffentlichte Änderung, die nicht erscheint.
