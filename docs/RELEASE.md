# Prüfung und Veröffentlichung

Stand: 27. November 2026. Veröffentlichung als eigenes Projekt auf Cloudflare Workers, GitHub-Repository `marioobst/obst-rallye`, Verlinkung auf obst.party.

## Automatisierte Prüfungen

`npm run check` umfasst zehn Simulation-/Speichertests, den Build und die Prüfung des vollständigen Pakets. Geprüft werden feste Strecken mit sicherer Ausweichspur, reproduzierbare Beschleunigung, Begrenzung verspäteter Frames, einmaliges Sammeln, Zusammenstöße und kurze Schutzzeit, Grasbremse, vollständiger Abschluss aller drei Strecken, Medaillengrenzen und validierte freiwillige lokale Bestzeiten mit blockiertem Speicher.

Alle sechs HTML-Seiten werden auf genau eine H1, eindeutige IDs, Metadaten, lokale Verweise, strukturierte Daten mit passendem CSP-Hash, identischen Footer und alphabetische Social-Reihenfolge geprüft. Jeder ausgelieferte Einzelbaustein bleibt unter 2 MiB. Die Laufzeit enthält keine Netzwerk-API; die CSP setzt `connect-src 'none'`.

## Browserprüfung

Die Prüfung erfolgte ausschließlich im integrierten ChatGPT-Browser, lokal und auf der veröffentlichten Workers-Adresse.

- Spiel bei 320 × 740 und 390 × 844 ohne horizontalen Überlauf; Tablet 768 × 1024 und Desktop 1280 × 900 geprüft.
- Großansicht bei 844 × 390 geprüft. Ein zunächst verdeckter Schließen-Knopf wurde korrigiert und erneut bedient.
- Tatsächliche Wischgeste, gehaltene Pfeiltasten, Pause, Streckenwechsel und Auswahl von Aik verwendet.
- Vollständige Live-Fahrt auf Erdbeerfelder: **1:41.28, 96 Obstkörbe, 24 Zusammenstöße, Bronze**. Ergebnisanzeige und Bestzeit funktionierten, keine Browserfehler oder Warnungen.
- Freiwilliges Speichern eingeschaltet; die tatsächliche Bestzeit blieb nach Neuladen erhalten. Ausschalten und erneutes Neuladen entfernten die gespeicherte Bestzeit. Gesonderter Löschknopf ebenfalls bedient.
- Link kopieren erfolgreich; alphabetische Social-Links und Canonical-Ziel geprüft.
- Alle fünf Informations-/404-Seiten bei 320 Pixeln mit korrekten Canonical-/OG-Adressen, je einer H1 und einem Footer geprüft.
- Vier Spielkarten und geladene Titelbilder auf obst.party live bestätigt, Handyübersicht bei 390 Pixeln ohne Überlauf. Spielkarte bis zur Rallye und Rückweg zur Übersicht tatsächlich benutzt. Gartenwache-Footer bis zur Rallye benutzt und neuer Link auch in Fruchtfusion bestätigt.

Echte Browser-Screenshots: [Desktop](screenshot-desktop.jpg), [Handy](screenshot-mobile.jpg). Sie zeigen die laufende Fahrt. Alle drei Strecken werden automatisiert vollständig bis zum Ziel simuliert; nur Erdbeerfelder wurde zusätzlich in Echtzeit live zu Ende gefahren.

Browsergrößen ersetzen keine Tests auf physischen iOS- oder Android-Geräten. Die native Betriebssystem-Teilen-Auswahl wurde nicht geöffnet. Leistung auf einzelnen älteren Geräten bleibt geräteabhängig.

## Bewusste Grenzen

Einzelspielerspiel mit festen Strecken, ohne Mehrspieler, serverseitige Bestenliste oder Accounts. Die Fahrt erfordert Sehvermögen; Knöpfe, Menüs und Ergebnisansagen sind beschriftet. Reduzierte Effekte entfernen die zusätzliche Zierbewegung, nicht die notwendige Fahrtbewegung. Kein Offline-Service-Worker. Bei starkem Browserlag läuft die Simulation langsamer statt nach einem Hintergrundaufenthalt große Zeitsprünge zu machen.

## Veröffentlichungsablauf

Das öffentliche Repository wurde mit Cloudflare Workers Builds verbunden. Produktionsbranch `main`, Stammverzeichnis `/`, `npm run check` und `npx wrangler@4.169.0 deploy`. Bestehende GitHub-Installation und vorhandenes Build-Token wurden verwendet, keine neuen Zugangsdaten erstellt. Vorschau-Builds sind aus. Erster erfolgreicher Build: `338beac1-8b63-4ef2-8afc-3e70cda81ef6`, aktive Version `af7851cc`.

Ein zusätzlicher Quellcode-Commit räumt im Pausen-/Zielbildschirm die letzte Fahrmeldung auf und setzt die Tempoanzeige im Ziel auf null. Seine automatische Veröffentlichung wird abschließend direkt im Workers-Dashboard bis zum terminalen Ergebnis geprüft. Die gemeinsame Navigation wurde auch in den drei bisherigen Repositories veröffentlicht. Die Dokumentation enthält keine individuellen Besucher oder fremde Spielsitzungen.

## Spielnamen und fünftes Spiel – 28. November 2026

Gemeinsamer Footer mit Obstgartenwache, Obst-Fusion, Obst-Rallye, Obstfangen! und OBST ’n PLOPP. Neue öffentliche Pfade werden vom obst-party-Worker bereitgestellt; bisherige Pfade leiten mit HTTP 308 weiter. Bestehende Spielregeln und Speicherkennungen bleiben unverändert. Tests und Veröffentlichungspaket wurden lokal mit npm run check geprüft. Neue Titelmotive sind separat samt Bildprompts dokumentiert.
