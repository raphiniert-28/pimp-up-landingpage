# Hofkasten – Verkaufsautomaten für Hofläden

Landingpage für ein Semesterprojekt im Kurs **Digital Business & Digital Marketing**
(HOK | Hochschule Kufstein Tirol, WS 2026/27).

**Team „Pimp Up“:** Raphael, Julian, Jakob, Enrico, Peter

> Studentenprojekt. Kein reales Angebot, es kommen keine Verträge zustande.
> „Hofkasten“ ist ein Arbeitsname.

---

## Worum geht's

| | |
| --- | --- |
| **Case** | Wir verkaufen individuell angepasste Verkaufsautomaten an kleine lokale Betriebe in Österreich (B2B). |
| **Ziel der Seite** | Betriebe fragen einen Beratungstermin an. Mehr nicht. |
| **Für wen** | Hofläden und Hofmetzgereien in Tirol, die rund um die Uhr verkaufen wollen. |
| **Versprechen** | 24/7 verkaufen ohne Personal, Automat nach Maß, Aufstellung inklusive. |
| **Kanäle** | Google Search Ads + Messen |
| **Ziel (SMART)** | 20 Terminanfragen in den ersten 8 Wochen nach Go-live, davon 5 verkaufte Automaten |

### Die Rechnung dahinter (Annahme)

1.000 € Deckungsbeitrag pro Automat, 1 von 4 Anfragen kauft → eine Anfrage darf max. **250 €** kosten.
Bei 1,98 € CPC sind das ≈ 125 Klicks pro Anfrage, also ~0,8 % Conversion Rate nötig.

### Keywords

| Keyword | Intent | Suchen/Monat (AT) | CPC |
| --- | --- | --- | --- |
| verkaufsautomat kaufen | transaktional (Hauptkeyword) | 110 | 1,98 € |
| warenautomat kaufen | transaktional | 70 | 1,38 € |
| verkaufsautomat kosten | kommerziell | 10 | 1,49 € |

Quelle: Ubersuggest, Österreich, Deutsch, 17.11.2026.

---

## Die Seite von oben nach unten

| # | Abschnitt | Überschrift | Inhalt |
| --- | --- | --- | --- |
| 1 | Hero | Verkaufsautomat kaufen – Ihr Hofladen, rund um die Uhr geöffnet | Nutzen in einem Satz, Buttons „Beratungstermin anfragen“ + „Anrufen“ |
| 2 | Nutzen | Verkauf ohne Personal – was ein Automat Ihnen bringt | 4 Kacheln: rund um die Uhr · keine Zeit an der Kassa · neue Kunden · eigenes Design |
| 3 | Angebot | Hofladen-Automat und Fleischautomat – nach Maß | 3 Modelle als Slider, „ab“-Preis zzgl. USt. |
| 4 | Rechner | Ab wann rechnet sich Ihr Automat? | 3 Schieberegler, Ergebnis live |
| 5 | Ablauf | So kommt der Automat zu Ihnen | Beratung → Angebot → Aufstellung → Service |
| 6 | Vertrauen | Ihr Ansprechpartner aus der Region | Foto, Name, Telefon, E-Mail |
| 7 | FAQ | Häufige Fragen zum Verkaufsautomaten | 5 Fragen (= unsere GEO-Fragen) |
| 8 | Formular | Beratungstermin anfragen | 3 Schritte: Produkte (Mehrfachauswahl) → Standort → Kontakt |
| – | Footer | – | Impressum, Datenschutz, Cookie-Einstellungen |
| – | Danke-Seite | Danke, Ihre Anfrage ist da! | Rückruf in 2 Werktagen, zählt in GA4 als Conversion |

---

## Design & Interaktion

Jede Interaktion zahlt auf das eine Ziel ein: die Terminanfrage. Kein Effekt nur zur Deko.

**Designregeln**

- Mobile first, Inhalt max. 1200 px breit
- Abstände nur im 8-px-System (8, 16, 24, 32, 48, 64, 80, 96)
- 2 Schriften: Space Grotesk (Überschriften), Inter (Text); Fließtext ≥ 16 px, Zeilenhöhe 1,5, Typo-Skala 1,25
- Farbpalette: Primär Tanne `#234E46` (Buttons, Links, dunkle Flächen), Sekundär Salbei `#94B3A6` (Linien, Punkte, ruhige Flächen), Akzent Apricot `#F4A261` (Haupt-CTA im Hero, Fokus – sparsam); Kontrast WCAG 2.2 AA
- Eine H1, einheitlicher Button-Stil
- Klickflächen ≥ 44 × 44 px, sichtbarer Fokus, alles per Tastatur bedienbar
- Alle Farben, Abstände und Schriftgrößen als Design-Tokens in `css/styles.css` (`:root`)
- Animationen ≤ 450 ms, `prefers-reduced-motion` wird respektiert

**Interaktive Elemente**

- Sticky Header mit CTA; am Handy fixe Leiste „Anrufen“ + „Termin anfragen“
- Modell-Slider: wischt beim Klick seitlich weiter, Punkte-Navigation, Pfeiltasten, Swipe am Handy
- Rentabilitätsrechner mit Live-Ergebnis
- Formular in 3 Schritten: Auswahl-Kacheln, Fortschrittsbalken, Fehlermeldungen, kein Seiten-Reload
- FAQ-Akkordeon mit `details`/`summary` (barrierefrei, funktioniert auch ohne JS)
- Eindeutige IDs für alle CTAs (für GA4-Events und den A/B-Test)

---

## Technik

```
index.html      Landingpage
danke.html      Danke-Seite nach der Anfrage
css/styles.css  Styles + Design-Tokens
js/main.js      Slider, Rechner, FAQ, Formular (Vanilla JS, keine Abhängigkeiten)
```

Kein Build-Schritt nötig. Lokal starten: `npx serve .` oder `python3 -m http.server`.

### Online stellen mit GitHub Pages

1. Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`
2. Nach ca. 1 Minute erreichbar unter `https://<user>.github.io/<repo>/`
3. Eigene Domain: Settings → Pages → Custom domain, HTTPS aktivieren

---

## Offene Punkte

Platzhalter im Code sind in eckigen Klammern markiert, z. B. `[PREIS]`.

- [ ] Firmenname final + Marken- und Domaincheck (see.ip, TMview)
- [ ] Preise für Outdoor- und Fleisch-Modell (`[PREIS]`)
- [ ] Ansprechperson: `[NAME]`, `[ROLLE]`, `[TELEFON]`, `[E-MAIL]`, `[TEAM-E-MAIL]`
- [ ] Fotos 1, 3, 4, 5, 7 laut Fotoliste – nur eigene, lizenzierte oder freigegebene Bilder
- [ ] `impressum.html` und `datenschutz.html` anlegen
- [ ] Formular an einen Dienst anbinden (POST, keine Daten in der URL) – TODO in `js/main.js`
- [ ] Google Fonts lokal hosten (DSGVO)
- [ ] Cookie-Banner, der GA4 bis zur Zustimmung blockiert
- [ ] GA4 einrichten, Danke-Seite als Conversion
- [ ] PageSpeed Insights mobil ≥ 90
- [ ] Texte in eigenen Worten überarbeiten + AI-Log führen

## Rechtliche Grundlagen (Kurzüberblick, keine Rechtsberatung)

- Lebensmittelverkauf per Automat: freies Handelsgewerbe
- Automat außerhalb des Betriebsstandorts: vorher der Bezirkshauptmannschaft melden (§ 52 Abs. 1 GewO)
- Kein Alkohol per Automat außerhalb der Betriebsräume (§ 52 Abs. 2 GewO)
- Lebensmittel: Registrierung bei der Behörde + Hygienekonzept (HACCP)
- Automaten fallen nicht unter das Öffnungszeitengesetz

Quellen: [WKO OÖ Merkblatt Automatenverkauf](https://www.wko.at/ooe/handel/lebensmittelhandel/merkblatt-301ooe-automatenverkauf.pdf) ·
[Land OÖ: Verkauf von Lebensmitteln mittels Automaten](https://www.land-oberoesterreich.gv.at/Mediendateien/Formulare/Dokumente_BH_RO/Verkauf%20von%20Lebensmitteln%20Getr%c3%a4nken%20mittels%20Automaten.pdf) ·
[WKO Hygiene](https://www.wko.at/oe/handel/lebensmittelhandel/hygiene)
