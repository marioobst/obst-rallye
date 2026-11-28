# Obst-Rallye

**Ein Korb voll Glück. Eine Straße voller Sommer.** Ein eigenständiges, kostenloses Pseudo-3D-Arcade-Rennspiel von Mario & Aik für Handy, Tablet und Computer.

- **[Jetzt spielen](https://obst.party/obst-rallye/)**
- [Spieleübersicht auf obst.party](https://obst.party/)
- [Quellen und Entstehung](https://obst.party/obst-rallye/quellen)

![Obst-Rallye im Spiel](docs/screenshot-desktop.jpg)

[Mobile Spielansicht](docs/screenshot-mobile.jpg)

## Spielen

Dein Obstlieferwagen beschleunigt automatisch. Ziehe mit einem Finger seitlich auf der Strecke, halte die großen Lenktasten oder verwende Pfeiltasten / A und D. Die Tastatur steuert, wenn die Rennstrecke oder ihre Knöpfe fokussiert sind. Touch und Maus verwenden Pointer Events, ohne Gerätesensoren oder Berechtigungsdialoge.

Jede gesammelte Frucht zählt als ein Obstkorb. Kisten und Pfützen bremsen, Fahren auf dem Gras kostet Tempo. Es gibt weder Leben noch ein Zeitlimit. Jede Fahrt lässt sich bis ins Ziel abschließen. Fahrer und Strecken sind von Anfang an frei verfügbar.

| Strecke | Landschaft | Goldzeit |
| --- | --- | --- |
| Erdbeerfelder | Sonnige Felder und sanfte Hügel | 1:44 |
| Zitronenhain | Sommerliche Haine und mehr Kurven | 1:57 |
| Abendmarkt | Dämmerung, Obststände und Laternen | 2:07 |

Gold erfordert höchstens zwei Zusammenstöße und eine Zeit bis zur Vorgabe. Silber erlaubt 17 Sekunden mehr und höchstens sieben Zusammenstöße. Jede abgeschlossene Fahrt bekommt mindestens Bronze. Die eingeblendete Tempozahl ist ein spielerischer Maßstab, keine physikalisch geeichte Geschwindigkeitsanzeige.

Mario fährt einen korallroten, Aik einen blauen Lieferwagen. Beide verwenden dieselbe Physik. Aik ist eine künstlerische Figur, kein live zugeschalteter KI-Fahrer. Das Spiel ist ein Einzelspielerspiel.

P, Escape oder die Pausentaste halten an. Tabwechsel, Fensterwechsel und das Öffnen eines Menüs pausieren ebenfalls. Fortsetzen erfolgt bewusst mit einem kurzen Countdown. Eine Großansicht ist für Handy-Querformat und Tablets verfügbar; Escape verlässt sie. Ton ist anfangs aus. Weniger zusätzliche Bewegung berücksichtigt zunächst die Systemeinstellung; die für das Spiel nötige Fahrbewegung bleibt erhalten.

## Entwicklung

Node.js 22 oder neuer, Python 3 für die lokale Vorschau. Keine npm-Abhängigkeiten zum Bauen oder Spielen.

```sh
npm run check
npm run preview
```

Vorschau: `http://127.0.0.1:8794/obst-rallye/`. Nach Änderungen neu bauen und im Browser neu laden. Die Vorschau bildet die HTML-Routen und Sicherheitsheader nach.

| Datei | Aufgabe |
| --- | --- |
| `engine.mjs` | Deterministische Strecken, Objekte, Kollisionen, Medaillen |
| `render.mjs` | Eigene Canvas-2D-Projektion, Landschaft, Fahrzeuge, SVG-Fahrer |
| `app.mjs` | Feste Simulationsschritte, Eingaben, Pause, Audio, Ergebnisse |
| `storage.mjs` | Freiwillige, validierte lokale Bestzeiten |
| `game.html`, `style.css` | Responsive Spieloberfläche |
| `pages.mjs`, `site.mjs` | Informationsseiten und Teilen-Menü |
| `build.mjs`, `check.mjs` | HTML, Metadaten, CSP und Paketprüfung |
| `footer.mjs`, `footer.css` | Gemeinsamer Footer der Spielhalle |
| `assets/`, `docs/ART.md` | Titelmotiv, Figurenbilder und Herkunft |

Die Simulation arbeitet mit festen 1/60-Sekunden-Schritten. Ein verspäteter Browserframe kann höchstens 50 ms nachholen; Hintergrundzeit wird nicht zur Fahrzeit addiert. Hindernisse und sichere Sammelspuren werden mit festem Startwert je Strecke erzeugt. Kollisionen hängen von überquerter Distanz und seitlichem Abstand ab, nicht von der Renderfrequenz.

Die Canvas-Auflösung ist auf höchstens 1,6 Gerätepixel pro CSS-Pixel begrenzt. Es gibt keine 3D-Bibliothek, externen Texturen oder laufenden Netzwerkzugriffe. Ein vollständiger Rennabschluss auf jeder Strecke wird im Simulationstest geprüft. QA und Grenzen: [docs/RELEASE.md](docs/RELEASE.md).

## Datenschutz

Keine Cookies, Anmeldung, Werbung, Analyse oder Besucherkennungen. Eine laufende Fahrt bleibt im Arbeitsspeicher. Die freiwillige Funktion „Bestzeiten auf diesem Gerät merken“ ist zunächst aus und verwendet ausschließlich `localStorage` mit dem Schlüssel `obst-rallye-records-v1`.

Gespeichert werden Formatversion sowie beste Zeit, Obstkörbe, Zusammenstöße und Medaille je Strecke. Keine laufende Runde, Fahrerwahl, persönlichen Daten oder Eingabehistorie. Ausschalten oder Löschen entfernt den Eintrag. Bei blockiertem Speicher bleibt das Spiel benutzbar. Cloudflare verarbeitet unabhängig vom Spiel technisch notwendige Verbindungsdaten; Einzelheiten stehen im [Datenschutz](https://obst.party/obst-rallye/datenschutz).

Teilen auf allen Seiten: Bluesky, Facebook, Telegram, WhatsApp und X in alphabetischer Reihenfolge, dazu Link kopieren, E-Mail und das Geräte-Teilen-Menü. Nur Canonical-Adresse und Seitentitel werden vorbereitet. Es werden keine fremden Social-Skripte eingebettet. Jede Seite einschließlich 404 erhält eigene Metadaten und denselben statischen Footer.

## Automatische Veröffentlichung über Cloudflare Workers

**Ausschließlich Cloudflare Workers. Kein Cloudflare Pages.** Dieses Spiel liegt in einem eigenen Ordner und eigenem Repository. Cloudflare Workers Builds ist mit dem Produktionsbranch `main` verbunden.

| Einstellung | Wert |
| --- | --- |
| Worker | `obst-rallye` |
| Repository | `marioobst/obst-rallye` |
| Branch / Stammverzeichnis | `main` / `/` |
| Build-Befehl | `npm run check` |
| Bereitstellungsbefehl | `npx wrangler@4.169.0 deploy` |
| Asset-Verzeichnis | `dist` aus `wrangler.jsonc` |
| Vorschau-Builds | ausgeschaltet |
| Anwendungstelemetrie | keine; Worker-Observability deaktiviert |

Änderung lokal prüfen, committen und nach `main` übertragen. Cloudflare baut und veröffentlicht automatisch nur nach bestandenem Check. GitHub Actions führt zusätzlich dieselben Tests aus. Bei einem fehlgeschlagenen Build bleibt die bisherige Veröffentlichung erreichbar. Es müssen keine einzelnen Dateien in Cloudflare hochgeladen werden. Zugangsdaten gehören nicht ins Repository.

Der gemeinsame Footer wird identisch in `obst-party/src`, `gartenwache/src`, `fruchtfusion` und diesem Repository gepflegt. Informationslinks bleiben relativ zum jeweiligen Angebot. Die Spielhalle verlinkt das Spiel über eine eigene illustrierte Karte.

## Herkunft und Weiterbauen

Technische Anregung: [Jake Gordon: How to build a racing game](https://jakesgordon.com/writing/javascript-racer/) und [javascript-racer](https://github.com/jakesgordon/javascript-racer). Die ältere Demo wurde als technische Inspiration betrachtet. Für Obst-Rallye wurden Simulation, Projektion, Touchsteuerung, Fahrzeuge, Hindernisse und Oberfläche neu geschrieben. Keine fremden Code-, Bild- oder Audiodateien wurden kopiert.

Der eigene Code und die technische Dokumentation stehen unter [MIT](LICENSE). Künstlerische Rasterbilder, Namen, Figuren und Persönlichkeitsrechte sind gesondert behandelt: [ASSET-LICENSE.md](ASSET-LICENSE.md). Titelmotiv: integriertes Imagegen; vollständiger Prompt und Herkunft in [docs/ART.md](docs/ART.md). Mario-&-Aik-Bilder aus der eigenen Gartenwache-Serie wurden unverändert wiederverwendet. Das Titelmotiv ist eine Werbeillustration, kein Screenshot des Spiels.

Dieses Repository dokumentiert Projekt, Quellen und Veröffentlichungsadresse, keine Besucher oder individuellen Fahrten. Andere Entwickler werden nicht automatisch angeschrieben.


## Öffentliche Adressen seit 28. November 2026

Die Spiele sind unter https://obst.party/obstfangen, https://obst.party/gartenwache, https://obst.party/fruchtfusion und https://obst.party/obst-rallye erreichbar. Auch Impressum, Datenschutz, Quellen, Bilder und Teilen-Adressen des jeweiligen Spiels liegen unter seinem Pfad.

Der Worker `obst-party` ist der öffentliche Einstieg und ruft die drei eigenständigen Spiele über interne Cloudflare Service Bindings auf. Die Spiele behalten ihre eigenen Repositories und automatischen Workers Builds; Aktualisierungen benötigen keinen neuen Build der Spielhalle. Alle vier Wrangler-Konfigurationen setzen `workers_dev: false` und `preview_urls: false`. Es werden keine öffentlichen Ersatzadressen oder externen Proxy-Fetches verwendet.

Spielstände verwenden denselben Ursprung obst.party und getrennte lokale Schlüssel je Spiel. Zuvor unter einer alten Worker-Adresse gespeicherte Daten werden durch den Ursprungswechsel nicht automatisch übertragen. Die Merken-Funktionen bleiben freiwillig. Ein neues Spiel erhält künftig ebenfalls einen obst.party-Pfad und einen ausschließlich intern erreichbaren Worker.

## Gemeinsame Spielnamen und Navigation – 28. November 2026

Der gemeinsame Footer und die Informationsseiten verwenden die Namen **Obstgartenwache**, **Obst-Fusion**, **Obst-Rallye**, **Obstfangen!** und **OBST ’n PLOPP**. Neue öffentliche Pfade: `/obstgartenwache`, `/obst-fusion`, `/obst-n-plopp`. Die alten Gartenwache-/Fruchtfusion-Adressen leitet der obst-party-Worker weiter. Das Rallye-Spiel und seine freiwillige Speicherung bleiben unverändert.
