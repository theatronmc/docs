---
title: Kompatibilität
description: Paper-Targets, die Runtime-ABI, Java- und Kotlin-Versionen und die Serveranforderungen, die eine Erweiterung zum Laden erfüllen muss.
sidebar:
  order: 4
sourceHash: cd4f429c85fc
---

Eine Erweiterung wird nur geladen, wenn ihr Build zum Server passt. Diese Seite erklärt, was übereinstimmen muss.

## Paper-Targets

Ein JAR wird für ein Paper-Target gebaut. Das Theatron-Plugin unterstützt diese Targets:

| Target          | Minecraft | Java für den Build |
| --------------- | --------- | ------------------ |
| `paper-1.21.4`  | 1.21.4    | 21                 |
| `paper-1.21.6`  | 1.21.6    | 21                 |
| `paper-1.21.7`  | 1.21.7    | 21                 |
| `paper-1.21.8`  | 1.21.8    | 21                 |
| `paper-1.21.10` | 1.21.10   | 21                 |
| `paper-1.21.11` | 1.21.11   | 21                 |
| `paper-26.1.2`  | 26.1.2    | 25                 |
| `paper-26.2`    | 26.2      | 25                 |
| `paper-26.3`    | 26.3      | 25                 |

Diese Liste stammt aus den [Plugin-Targets](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/apps/plugin/targets.json) von Core 99b5ae6. Das SDK, gegen das du baust, entscheidet, welche Targets es gibt. Wird ein deklariertes Target nicht unterstützt, schlägt der Build fehl und listet die unterstützten auf.

`./gradlew build` verpackt das erste aufgeführte Target. Wähle ein anderes mit `-Ptheatron.target=<target>`. Jedes Target bekommt in `build/libs/` ein eigenes JAR, `.release.json` und `.catalog.json`.

## Runtime-ABI

Jedes SDK-Release implementiert eine Runtime-ABI. Theatron lädt eine Erweiterung nur, wenn ihre ABI genau der ABI des Hosts entspricht. Es gibt keinen Bereich und keine Kompatibilität zwischen ABIs.

Wenn du auf ein SDK mit einer anderen ABI wechselst, ohne deinen Code zu portieren, stoppt der Build und sagt das. Aktualisiere nach dem Portieren `theatronAbi`.

## Versionen in der Vorlage

Die Vorlage legt jede Version einmal in `gradle.properties` fest.

| Eigenschaft       | Bedeutung                                                                              |
| ----------------- | -------------------------------------------------------------------------------------- |
| `theatronVersion` | Das Theatron-Release, dessen SDK und Gradle-Plugin die Erweiterungen zum Bauen nutzen. |
| `theatronAbi`     | Die Runtime-ABI, die dieses SDK implementiert.                                         |
| `kotlinVersion`   | Der Kotlin-Compiler. Er muss gleich oder neuer als das Kotlin des Hosts sein.          |

Der Gradle-Wrapper legt die Gradle-Version fest, und sie entspricht der von Core.

## Serveranforderungen

Eine Erweiterung läuft nur, wenn die Modulverträge, die sie nennt, verfügbar sind. Beide Beispiele der Vorlage nennen den Flow-Vertrag `theatron:flow`. Ist das Flow-Modul nicht geladen, werden die Beispiele mit `dependency_unresolved` abgelehnt.

Region-Trigger in einem Flow brauchen das Regions-Modul von Theatron, und das braucht WorldGuard und WorldEdit. Das Flow-Modul selbst braucht sie nicht.

Das LuckPerms-Beispiel braucht außerdem LuckPerms im deklarierten Bereich.

## Kotlin

Der Host liefert eine Kotlin-Standardbibliothek mit. Das Theatron-Plugin kompiliert deinen Code mit der Sprach- und API-Version des Kotlin des Hosts. Ein neuerer Compiler kann keine Aufrufe erzeugen, die der Host-Bibliothek fehlen. Ein Compiler, der älter ist als der des Hosts, lässt den Build fehlschlagen.

## Was das JAR enthält

Nur deine Klassen, `extension.json` und `theatron-extension-runtime.json`. Bündle nicht das SDK, die Modulverträge, Gson, die Kotlin-Standardbibliothek, die Paper-API oder die API eines Providers. Sie sind nur zum Kompilieren da, weil der Server sie bereitstellt.

## Was den Build fehlschlagen lässt

`check`, und damit `build`, führt `checkTheatronCompatibility` aus. Die Prüfung schlägt fehl, wenn:

- die deklarierte ABI von der ABI des SDK abweicht;
- ein deklariertes Target vom SDK nicht unterstützt wird;
- das gewählte Target nicht zu den deklarierten Targets des Moduls gehört.

Der Build schlägt außerdem fehl, wenn der Blueprint-Deskriptor nicht validiert, wenn die Erweiterungs-ID nicht mit dem `namespace` des Moduls beginnt und wenn dein Kotlin älter ist als das des Hosts.

## Weiter

- [Baue deine erste Erweiterung](/de/extensions/quickstart/) für die Schritte zum Bauen und Installieren.
- [Lebenszyklus und Threading](/de/extensions/lifecycle-and-threading/) dazu, was eine Erweiterung auf dem Server blockiert.
- [Provider und Lizenzen](/de/extensions/providers-and-licensing/) für Plugins wie LuckPerms, die eine Erweiterung aufruft.
