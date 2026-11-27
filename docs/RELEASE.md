# Prüfung und Veröffentlichung

Stand: 27. November 2026. Veröffentlichung als eigenes Projekt auf Cloudflare Workers, GitHub-Repository `marioobst/obst-rallye`, Verlinkung auf obst.party.

## Automatisierte Prüfungen

`npm run check` umfasst zehn Simulation-/Speichertests, den Build und die Prüfung des vollständigen Pakets. Geprüft werden feste Strecken mit sicherer Ausweichspur, reproduzierbare Beschleunigung, Begrenzung verspäteter Frames, einmaliges Sammeln, Zusammenstöße und kurze Schutzzeit, Grasbremse, vollständiger Abschluss aller drei Strecken, Medaillengrenzen und validierte freiwillige lokale Bestzeiten mit blockiertem Speicher.

Alle sechs HTML-Seiten werden auf genau eine H1, eindeutige IDs, Metadaten, lokale Verweise, strukturierte Daten mit passendem CSP-Hash, identischen Footer und alphabetische Social-Reihenfolge geprüft. Jeder ausgelieferte Einzelbaustein bleibt unter 2 MiB. Die Laufzeit enthält keine Netzwerk-API; die CSP setzt `connect-src 'none'`.

## Browserprüfung

Die Prüfung erfolgt ausschließlich im integrierten ChatGPT-Browser. Geprüfte Ansichten und Abläufe werden vor Abschluss der Veröffentlichung hier ergänzt. Bildschirmgrößen im Browser ersetzen keine Tests auf physischen iOS- oder Android-Geräten. Die native Teilen-Auswahl hängt vom Betriebssystem ab.

## Bewusste Grenzen

Einzelspielerspiel mit festen Strecken, ohne Mehrspieler, serverseitige Bestenliste oder Accounts. Die Fahrt erfordert Sehvermögen; Knöpfe, Menüs und Ergebnisansagen sind beschriftet. Reduzierte Effekte entfernen die zusätzliche Zierbewegung, nicht die notwendige Fahrtbewegung. Kein Offline-Service-Worker. Bei starkem Browserlag läuft die Simulation langsamer statt nach einem Hintergrundaufenthalt große Zeitsprünge zu machen.
