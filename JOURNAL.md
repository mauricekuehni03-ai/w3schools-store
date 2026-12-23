# Journal

## Ziele

### Ubejd



### Maurice



### Stefan

Ich will verstehen, wie das Frontend mit Angular über die REST-API Daten aus der Datenbank anzeigt, speichert und ändert, und dies an meinen Use Cases erklären können. Ausserdem will ich sicher mit Git arbeiten: Branches, Commits und Pull Requests.

## Konzept

Unser w3schools-store kann am Ende Kategorien, Kunden und Lieferanten anzeigen, Kategorien und Kunden erstellen, ändern und löschen, und die Daten durchsuchen, sortieren und filtern. Wir arbeiten mit den Entities `categories`, `customers` und `suppliers`.

## Vorgehen

Wir bauen die Use Cases nacheinander in drei Blöcken: Zuerst macht Ubejd die ersten drei, dann Maurice drei, dann Stefan drei. Die drei Features bauen wir am Schluss zusammen.

| # | Use Case | Methode | Person |
|---|---|---|---|
| 1 | Kategorien anzeigen | `GET` | Ubejd  erledigt|
| 2 | Kategorie erstellen | `POST` | Ubejd erledigt |
| 3 | Kategorie ändern | `PATCH` | Ubejd erledigt |
| 4 | Kunden anzeigen | `GET` | Stefan erledigt |
| 5 | Kunde erstellen | `POST` | Stefan erledigt |
| 6 | Kunde ändern | `PATCH` | Stefan erledigt |
| 7 | Lieferanten anzeigen | `GET` | Maurice |
| 8 | Kategorie löschen | `DELETE` | Maurice |
| 9 | Kunde löschen | `DELETE` | Maurice |
| 10 | Kunden suchen | Feature | alle |
| 11 | Produkte nach Preis sortieren | Feature | alle |
| 12 | Produkte nach Kategorie filtern | Feature | alle |

### Wie wir Git einsetzen

Jeder Use Case bekommt einen eigenen Branch mit einem kurzen Namen auf Deutsch.

## Einträge
### Ubejd
19.12.2026, „Gemacht“

Gemacht:
Use Case "Kategorie ändern" (PATCH /categories/:id): Eine bestehende Kategorie kann jetzt geändert werden. Auf jeder Karte in der Kategorienliste gibt es einen Link "Change". Er öffnet eine Seite, die Name und Beschreibung der Kategorie im Formular zeigt. Nach dem Speichern erscheint eine Bestätigung, und die Änderung ist in der Liste sichtbar. Pull Request #3, gemergt von Stefan.

17.12.2026, „Gemacht“

Gemacht:
Use Case "Kategorien anzeigen" (GET /categories): Die Seite "Categories" zeigt alle Kategorien als Karten mit Name und Beschreibung. Während des Ladens und bei einem Fehler erscheint eine Meldung. Pull Request #1, gemergt von Maurice.
Use Case "Kategorie erstellen" (POST /categories): Über "New Category" im Menü kann man eine neue Kategorie mit Name und Beschreibung speichern. Danach zeigt die Seite die Nummer der neuen Kategorie. Pull Request #2.
Zusammen die Aufteilung der Use Cases festgelegt.
### Maurice

### Stefan
22.12.2026, „Gemacht“

Gemacht:
Use Cases 4 bis 6
Use Case "Kunden anzeigen" (GET /customers): Die Seite "Customers" zeigt alle Kunden als Karten mit Name, Kontaktperson, Postleitzahl, Ort und Land. Während des Ladens und bei einem Fehler erscheint eine Meldung. Branch kunden-anzeigen, Pull Request noch offen.
Use Case "Kunde erstellen" (POST /customers): Über "New customer" im Menü kann man einen neuen Kunden speichern. Der Name ist Pflicht. Danach zeigt die Seite die Nummer des neuen Kunden. Branch kunde-erstellen, Pull Request noch offen.
Use Case "Kunde ändern" (PATCH /customers/:id): Auf jeder Kundenkarte gibt es einen Link "Change". Er öffnet ein Formular mit den Daten des Kunden. Nach dem Speichern erscheint eine Bestätigung. Branch kunde-aendern, Pull Request noch offen.
Dies wurde aufgebaut nach Ubejds Kategorie-Seiten.