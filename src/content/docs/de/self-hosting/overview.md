---
title: Community preview
description: Wähle, ob du nur Studio oder eine spielbare lokale Paper-Testwelt ausführst, und erfahre, was du vor dem Einrichten der Community preview brauchst.
verifiedAgainst: 99b5ae6
sidebar:
  order: 1
sourceHash: e32115515a94
---

Die Community preview läuft auf deinem eigenen Rechner. Wähle das Setup, das zu dem passt, was du ausprobieren willst.

## Ein Setup wählen

| Setup              | Was du bekommst                                                                                                                                                                       | Anleitung                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Nur Editor         | Studio und die API. Du kannst den Editor erkunden und eine Änderung testen, ohne Minecraft auszuführen. Docker führt die lokalen Hintergrunddienste aus.                              | [Studio lokal ausführen](/de/self-hosting/install/)  |
| Spielbare Testwelt | Fügt einen Pack-Worker, Speicher, das Plugin und einen lokalen Paper-1.21.4-Server hinzu, damit du eine Änderung im Spiel sehen kannst. Der erste Build lädt Abhängigkeiten herunter. | [Paper verbinden](/de/self-hosting/linking-servers/) |

Bun und Node führen die Anwendung aus deinem Checkout aus.

## Bevor du anfängst

- macOS oder Linux.
- Git, Bun 1.4.2 und Node.js 24.
- Eine laufende Docker-Engine mit Compose v2 auf einem lokalen Unix-Socket.
- Für die spielbare Testwelt außerdem JDK 21 und ein Minecraft-Java-1.21.4-Client.

## Lokal halten

Halte die Entwicklungsdienste auf dem Loopback. Der Beispielserver nutzt Offline-Authentifizierung, leite seinen Port also niemals weiter. Halte das Verzeichnis `.local` privat, denn es enthält Signaturmaterial für deinen Arbeitsbereich. Für öffentliche Server hat das [gehostete Produkt](https://www.theatronmc.com/) ein eigenes Setup.

## Welcher Revision diese Seiten folgen

Diese Schritte folgen [Core 99b5ae6](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6). Für eine andere Revision nutze den Beitragsleitfaden aus deinem Checkout.

## Weiter

- [Lokale Dienste](/de/self-hosting/configuration/) listet die Ports und den Befehl auf, der jeden Dienst startet.
- [Neustart und Wiederherstellung](/de/self-hosting/operations/) behandelt Stoppen, Neustarten und die Wiederherstellung des lokalen Owners.
- [Release-Status](/de/project-status/) sagt, was die Preview enthält und unter welcher Lizenz sie steht.
