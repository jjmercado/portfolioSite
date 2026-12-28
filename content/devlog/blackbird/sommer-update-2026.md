---
title: '6-Monate-Update: Neue Welt, flüssiges Movement & erste Combat-Schritte'
description: 'Was ist zwischen Februar und September 2026 bei Blackbird passiert? Welt-Umbau, neue Animationen, überarbeitetes Input-Handling, Gegner-KI und erstes Leben in der Welt.'
date: '2026-09-02'
project: 'Blackbird'
project_image: '/games/blackbird/images/viewOfTown.png'
---

# 6-Monate-Update: Ein gewaltiger Schritt nach vorn

Seit dem letzten Devlog-Eintrag Ende Februar ist ein gutes halbes Jahr vergangen. Hinter den Kulissen hat sich bei **Blackbird** extrem viel getan! 

Bevor wir in die technischen Highlights eintauchen, ein kurzes persönliches Update: Im August hatte ich vier Wochen Urlaub und habe mir ganz bewusst viel Zeit für die Familie genommen. Nach dieser erholsamen Pause geht es nun mit voller Energie und frischen Ideen am Projekt weiter.

Hier ist die Zusammenfassung der wichtigsten Meilensteine aus den vergangenen Monaten:

---

## 1. Die Spielwelt von Grund auf umgebaut

Die bisherige Test-Umgebung hat ihren Dienst getan – nun war es Zeit für ein echtes Upgrade. Ich habe die Spielwelt komplett überarbeitet und neu strukturiert. 

Das Layout wirkt jetzt deutlich organischer, stimmungsvoller und bietet die perfekte Bühne für Erkundung und spätere Dungeon-Einstiege.

<!-- Hier kannst du deinen Screenshot oder dein Video zur neuen Welt einbinden: -->
<!--<NuxtImg src="/games/blackbird/images/viewOfTown.png" alt="Neuer Weltaufbau Blackbird" />-->
<!-- Alternativ als Video:
<video loop autoplay muted playsinline src="/portfolioSite/games/blackbird/videos/DEIN_WELT_VIDEO.mp4"></video>
-->

---

## 2. Saubere Bewegungen & neue Character-Animationen

Ein Action-RPG steht und fällt mit dem **Game Feel**. Deswegen habe ich die Locomotion-Pipeline gründlich überarbeitet:

* **Neue Animationen:** Der Held hat zusätzliche Übergangsanimationen und feinere Bewegungsabläufe bekommen.
* **Input-Refactoring:** Die Eingabelogik (Tastatur & Gamepad) wurde im Code komplett aufgeräumt und reagiert nun spürbar direkter und präziser.
* **Flüssiges Laufgefühl:** Der Charakter stoppt, dreht und beschleunigt nun deutlich natürlicher, ohne sich schwammig anzufühlen.

<!-- Hier kannst du dein Video zum neuen Movement einbinden: -->
<!--<video loop autoplay muted playsinline src="/portfolioSite/games/blackbird/videos/newWorldWalk.mp4"></video>-->

---

## 3. Erste Gegner-KI & Vorgeschmack aufs Kampfsystem

Das Kampfsystem ist das Herzstück von Blackbird. In den letzten Wochen ist der erste Prototyp für die **Gegner-KI** entstanden:

* Gegner erkennen nun die Spielfigur, nehmen die Verfolgung auf und gehen in Angriffsposition.
* Erste Treffer- und Schadensabfragen sind integriert, sodass man bereits richtige Scharmützel austragen kann.
* Damit lässt sich nun erstmals live im Spiel testen, wie sich Angriffsdistanzen, Timing und Trefferfeedback anfühlen.

---

## 4. Leben in der Bude: Die Hasen sind los! 🐇

Nichts wirkt unnatürlicher als eine statische, leere Welt. Um direkt für Atmosphäre zu sorgen, habe ich erstes dynamisches Wildlife implementiert:

* Kleine Hasen hoppeln nun frei durch die Umgebung, reagieren auf ihre Umwelt und suchen das Weite, wenn man ihnen zu nahe kommt.
* Das bringt sofort Leben in die Wiesen und Dörfer und dient gleichzeitig als stabiler Testlauf für das Pathfinding kleinerer Kreaturen.

---

## 5. Erstes Crafting-System: Aufwertung & Verbrauchsgüter ⚗️

Ein weiterer großer Schritt in Richtung RPG-Tiefe: Das erste **Crafting- und Upgrade-System** ist aktiv – zugegebenermaßen noch sehr rudimentär, aber es funktioniert und fühlt sich schon richtig gut an!

* **Waffen & Rüstungen aufwerten:** Ausrüstung kann über einen Schmied mit gesammelten Materialien stufenweise verbessert werden. Stats steigen, und bei höheren Stufen beginnt die Ausrüstung optisch zu leuchten – ein erster Vorgeschmack auf das geplante Flammen-Effekt-System.
* **Scrolls crafting:** Magische Schriftrollen lassen sich aus gefundenen Zutaten herstellen. Sie gewähren temporäre Boni wie erhöhten Schaden, Schutz oder Geschwindigkeit und bringen taktische Tiefe in Kämpfe und Erkundung.
* **Flasks crafting:** Tränke (Heiltränke, Ausdauerflaschen etc.) können selbst gebraut werden. Das Rezept-System ist aufgebaut und erste Flask-Typen sind bereits spielbar.

Das Crafting-Interface ist noch minimal gehalten – Funktion vor Form. Der Look wird in einem späteren Schritt ausgebaut.

---

## 6. Erste Game-UI & Inventory-System 🎒

Damit ein Spiel spielbar wird, braucht es mehr als nur Mechaniken – es braucht eine lesbare Oberfläche. Deswegen habe ich in diesem Zeitraum auch die ersten UI-Systeme aufgebaut:

* **Game-HUD:** Eine erste funktionale In-Game-Oberfläche zeigt Lebensanzeige, Ausdauer und Ressourcen übersichtlich an. Noch kein finales Design, aber vollständig funktional.
* **Inventory-System:** Gesammelte Ausrüstung, Materialien und Verbrauchsgüter lassen sich jetzt verwalten. Gegenstände können ausgerüstet, abgelegt und verglichen werden.
* **Item-Datenstruktur:** Hinter den Kulissen wurde ein sauberes System für Itemtypen, Raritäten und Stats aufgebaut, auf dem das spätere Crafting und Upgrade-System aufbaut.

Das Interface ist momentan noch sehr schlicht – Priorität war die Funktion. Ein vollständiges UI-Design kommt in einem späteren Schritt.

---

Bleibt gespannt – die nächsten Updates werden actionreich!
