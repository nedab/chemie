# 🧪 Chemie Sek I – Lern-App (Klasse 5–10)

Statische, client-seitige Lern-Web-App für **Chemie in der Oberschule Niedersachsen, Klassen 5–10**.
Vanille HTML/CSS/JavaScript – **kein Build-Schritt, keine Frameworks, keine npm-Pakete**. Nach dem ersten Laden komplett **offline nutzbar** (Service Worker). Fortschritt wird pro Gerät in `localStorage` gespeichert.

**Fachliche Grundlage:** Kerncurriculum Naturwissenschaften (Fach Chemie) für die Oberschule, Schuljahrgänge 5–10, Niedersächsisches Kultusministerium (Doppeljahrgänge 5/6, 7/8, 9/10; Basiskonzepte Stoff-Teilchen, Struktur-Eigenschaft, chemische Reaktion, Energie) – Quelle: cuvo.nibis.de / bildungsportal-niedersachsen.de.

## Live testen

**https://nedab.github.io/chemie/**

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Einstieg, lädt `styles.css`, `topics.js`, `app.js` |
| `styles.css` | komplettes Styling (kinderfest; Kacheln: iPad 2 Spalten / Handy 1 Spalte) |
| `topics.js` | **alle Lerninhalte als Datenobjekte** – 10 Themen, gruppiert nach Klasse 5–6 / 7–8 / 9–10, je 4 Abschnitte mit Lernkarte, SVG, Frage + 3 Hilfestufen |
| `app.js` | Logik: Hash-Routing, Rendering, Quiz, Hilfen, localStorage-Fortschritt, `APP_VERSION` |
| `sw.js` | Service Worker fürs Offline-Laden |

**Grafiken:** Icons und einige Schemata sind **selbst erstellte inline SVGs** (gemeinfrei, offline-sicher). **31 der 40 Abschnitte** nutzen echte Fotos/Grafiken von **Wikimedia Commons** – lokal in `assets/` gespeichert (weiterhin offline nutzbar), jeweils mit Lizenzangabe direkt unter dem Bild in der App und in der Tabelle unten. Die Zuordnung Abschnitt → Bild steht in `media.js`.

## ⚠️ Haftungshinweis (wichtig)

Die Inhalte dieser App wurden **mit KI-Unterstützung erstellt (Mistral Large 4 via OpenCode)** und sind **nicht fachlich geprüft**. Es besteht **keine Gewährleistung auf Richtigkeit und Vollständigkeit** – die App ist **nur eine Anregung zum Üben**. Maßgeblich für Unterricht und Prüfung sind das **Kerncurriculum** und der Unterricht der Lehrkraft. Fehler gefunden? Bitte der Lehrkraft melden.

## Erstellt mit

- **Code & Lerninhalte:** erstellt mit **Mistral Large 4** (KI-Agent via **OpenCode**) im Auftrag von **nedab** – fachlich geprüft und kuratiert
- **Bilder:** Wikimedia Commons (siehe Tabelle unten), Lizenzen: CC0 / Public Domain / CC BY / CC BY-SA
- **Lizenz des Projekts:** GPL-3.0 (siehe `LICENSE`)

## Bildquellen (assets/)

| Datei | Abschnitt | Quelle / Urheber | Lizenz |
|---|---|---|---|
| `assets/ionenbildung.svg` | salze/ionen | „Ionic bonding.svg“, EliseEtc – [File:Ionic_bonding.svg](https://commons.wikimedia.org/wiki/File:Ionic_bonding.svg) | CC BY-SA 3.0 |
| `assets/nacl-gitter.png` | salze/ionenbindung | „NaCl octahedra.svg“, Goran_tek-en – [File:NaCl_octahedra.svg](https://commons.wikimedia.org/wiki/File:NaCl_octahedra.svg) | CC BY-SA 4.0 |
| `assets/halit.jpg` | salze/salzeigenschaften | „Halite-rock-salt-inowroclaw-poland.jpg“, Zbynek Burival – [File:Halite-rock-salt-inowroclaw-poland.jpg](https://commons.wikimedia.org/wiki/File:Halite-rock-salt-inowroclaw-poland.jpg) | CC BY-SA 4.0 |
| `assets/nacl-molekuel.png` | salze/salzbildung | „Sodium-chloride-monomer-3D-vdW.png“, Claudio Pistilli – [File:Sodium-chloride-monomer-3D-vdW.png](https://commons.wikimedia.org/wiki/File:Sodium-chloride-monomer-3D-vdW.png) | Public Domain |
| `assets/schutzbrille.jpg` | labor-start/schutzausrustung | „Cool Science Glasses.jpg“, Alex Aqqexn – [File:Cool_Science_Glasses.jpg](https://commons.wikimedia.org/wiki/File:Cool_Science_Glasses.jpg) | CC BY-SA 4.0 |
| `assets/augendusche.jpg` | labor-start/unfall | „Augendusche.jpg“, Karbohut – [File:Augendusche.jpg](https://commons.wikimedia.org/wiki/File:Augendusche.jpg) | CC BY-SA 4.0 |
| `assets/beaker.jpg` | stoffe/stoff-koerper | „Beakers.jpg“ – [File:Beakers.jpg](https://commons.wikimedia.org/wiki/File:Beakers.jpg) | CC BY-SA 2.5 |
| `assets/oel-wasser.jpg` | stoffe/dichte | „Oil and water.jpg“, neekoh.fi – [File:Oil_and_water.jpg](https://commons.wikimedia.org/wiki/File:Oil_and_water.jpg) | CC BY 2.0 |
| `assets/magnet.jpg` | trennen/sieben-magnet | „Iron sand attracted to a magnet.jpg“, Jlahorn – [File:Iron_sand_attracted_to_a_magnet.jpg](https://commons.wikimedia.org/wiki/File:Iron_sand_attracted_to_a_magnet.jpg) | CC BY-SA 3.0 |
| `assets/filtration.jpg` | trennen/filtrieren | „Buchner funnel.jpg“, Alljal – [File:Buchner_funnel.jpg](https://commons.wikimedia.org/wiki/File:Buchner_funnel.jpg) | CC BY-SA 3.0 |
| `assets/destillation.png` | trennen/verdampfen-destillieren | „Simple distillation apparatus labelled.svg“, Fadingblitz – [File:Simple_distillation_apparatus_labelled.svg](https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus_labelled.svg) | CC0 |
| `assets/bunsenbrenner.png` | brenner/aufbau | „Bunsenbrenner.svg“, Tobias Rütten, Metoc – [File:Bunsenbrenner.svg](https://commons.wikimedia.org/wiki/File:Bunsenbrenner.svg) | CC BY-SA 2.5 |
| `assets/blaue-flamme.jpg` | brenner/flammen | „Blue flame.jpg“ – [File:Blue_flame.jpg](https://commons.wikimedia.org/wiki/File:Blue_flame.jpg) | CC BY-SA 3.0 |
| `assets/gasflamme.jpg` | brenner/anjuenden | „Gas flame.jpg“, George Shuklin – [File:Gas_flame.jpg](https://commons.wikimedia.org/wiki/File:Gas_flame.jpg) | Public Domain |
| `assets/feuerloescher.jpg` | brenner/sicher-arbeiten | „Feuerlöscher.jpg“, Benspi1989 – [File:Feuerlöscher.jpg](https://commons.wikimedia.org/wiki/File:Feuerlöscher.jpg) | CC BY-SA 3.0 |
| `assets/eis-schmilzt.jpg` | teilchen/schmelzen-erstarren | „Melting - Flickr - Trinity.jpg“, Rebecca Partington – [File:Melting_-_Flickr_-_Trinity.jpg](https://commons.wikimedia.org/wiki/File:Melting_-_Flickr_-_Trinity.jpg) | CC BY-SA 2.0 |
| `assets/kondensation.jpg` | teilchen/verdampfen-kondensieren | „Condensation.jpg“, Olt54 – [File:Condensation.jpg](https://commons.wikimedia.org/wiki/File:Condensation.jpg) | Public Domain |
| `assets/streichholz.jpg` | reaktion/kennzeichen | „Burning match.jpg“, Осадчая Екатерина – [File:Burning_match.jpg](https://commons.wikimedia.org/wiki/File:Burning_match.jpg) | CC BY-SA 4.0 |
| `assets/brenndreieck.png` | reaktion/brenndreieck | „Fire triangle.svg“, Gustavb – [File:Fire_triangle.svg](https://commons.wikimedia.org/wiki/File:Fire_triangle.svg) | CC BY-SA 3.0 |
| `assets/feuerloescher2.jpg` | reaktion/masse-loeschen | „Fire extinguisher.jpg“ – [File:Fire_extinguisher.jpg](https://commons.wikimedia.org/wiki/File:Fire_extinguisher.jpg) | CC BY-SA 3.0 |
| `assets/bohr.png` | atombau/schalen | „Bohr atom model.svg“, JabberWok – [File:Bohr_atom_model.svg](https://commons.wikimedia.org/wiki/File:Bohr_atom_model.svg) | CC BY-SA 3.0 |
| `assets/pse.png` | atombau/pse | „Periodensystem.svg“, Pnyx – [File:Periodensystem.svg](https://commons.wikimedia.org/wiki/File:Periodensystem.svg) | CC0 |
| `assets/edelgase.jpg` | atombau/familien | „Neon sign.jpg“, PLBechly – [File:Neon_sign.jpg](https://commons.wikimedia.org/wiki/File:Neon_sign.jpg) | CC BY-SA 4.0 |
| `assets/zitronen.jpg` | saeure-base/saeur-alkalisch | „Lemons.jpg“, Andrew Comings – [File:Lemons.jpg](https://commons.wikimedia.org/wiki/File:Lemons.jpg) | CC BY 2.0 |
| `assets/rotkohl.jpg` | saeure-base/indikatoren | „Red cabbage indicator.jpg“, Epaenurk – [File:Red_cabbage_indicator.jpg](https://commons.wikimedia.org/wiki/File:Red_cabbage_indicator.jpg) | CC BY-SA 3.0 |
| `assets/ph-skala.jpg` | saeure-base/ph-skala | „PH scale.jpg“, Brightyellowjeans – [File:PH_scale.jpg](https://commons.wikimedia.org/wiki/File:PH_scale.jpg) | CC BY-SA 4.0 |
| `assets/burette.jpg` | saeure-base/neutralisation | „Burette.jpg“, GOKLuLe – [File:Burette.jpg](https://commons.wikimedia.org/wiki/File:Burette.jpg) | CC BY-SA 3.0 |
| `assets/diamant-graphit.jpg` | organik/kohlenstoff | „Diamond and graphite.jpg“, Itub – [File:Diamond_and_graphite.jpg](https://commons.wikimedia.org/wiki/File:Diamond_and_graphite.jpg) | CC BY-SA 3.0 |
| `assets/gasherd.jpg` | organik/alkane | „Gas stove flame.jpg“, Ivan Radic – [File:Gas_stove_flame.jpg](https://commons.wikimedia.org/wiki/File:Gas_stove_flame.jpg) | CC BY 2.0 |
| `assets/pumpjack.jpg` | organik/fossile-brennstoffe | „Pump Jack at the Lost Hills Oil Field…“, Richard Masoner / Cyclelicious – [File:Pump_Jack_at_the_Lost_Hills_Oil_Field_In_Central_California.jpg](https://commons.wikimedia.org/wiki/File:Pump_Jack_at_the_Lost_Hills_Oil_Field_In_Central_California.jpg) | CC BY-SA 2.0 |
| `assets/plastikmuell.jpg` | organik/kunststoffe | „Plastic pollution.jpg“, Mandeiya flower – [File:Plastic_pollution.jpg](https://commons.wikimedia.org/wiki/File:Plastic_pollution.jpg) | CC BY-SA 4.0 |

Neue externe Bilder: nur freie Lizenzen (CC0 / Public Domain / CC-BY / CC-BY-SA), lokal nach `assets/` laden, in `assets/manifest.json` eintragen (wird vom Service Worker gecached) und in `media.js` bzw. `media.source` zuordnen.

## Themen & Tiefe Links (Hash-Routing, direkt aufrufbar, QR-Code-tauglich)

| Klasse | Topic-ID | Thema |
|---|---|---|
| 5–6 | `labor-start` | Sicher im Chemieraum (Regeln, GHS, Unfälle) |
| 5–6 | `stoffe` | Stoffe & ihre Eigenschaften (inkl. Dichte) |
| 5–6 | `trennen` | Gemische trennen (Sieben, Filtrieren, Destillieren …) |
| 7–8 | `brenner` | Der Gasbrenner |
| 7–8 | `teilchen` | Teilchenmodell & Aggregatzustände |
| 7–8 | `reaktion` | Chemische Reaktion & Feuer (Brenndreieck, exo/endotherm) |
| 9–10 | `atombau` | Atombau & Periodensystem |
| 9–10 | `salze` | Salze & Ionenbindung |
| 9–10 | `saeure-base` | Säuren, Basen & pH-Wert |
| 9–10 | `organik` | Organische Chemie (Alkane, Erdöl, Kunststoffe) |

URL-Formate:

| URL-Format | Ziel |
|---|---|
| `https://nedab.github.io/chemie/#/` | Startseite (nach Jahrgängen gruppiert + Suche) |
| `…/#/thema/<topic-id>` | Themen-Übersicht, z. B. `…/#/thema/brenner` |
| `…/#/thema/<topic-id>/<abschnitt-id>` | einzelner Abschnitt, z. B. `…/#/thema/atombau/pse` |
| `…/#/thema/<topic-id>/abschluss` | Abschlussseite mit Sternen |

Beim Neuladen bleibt die Position erhalten (alles clientseitig über `location.hash`).

## Neues Thema hinzufügen (in `topics.js`)

1. Ein Objekt in das Array `TOPICS` kopieren und anpassen:

```js
{
  id: "mein-thema",            // nur Kleinbuchstaben/Bindestriche – wird Teil der URL
  grade: "9–10",               // "5–6" | "7–8" | "9–10" – gruppiert die Startseite automatisch
  version: "v1.0",              // steht klein auf der Kachel
  title: "Titel des Themas",
  subtitle: "Kurzer Untertitel",
  keywords: "suchbegriffe für die Startseiten-Suche",
  icon: '<svg …>…</svg>',      // inline SVG als String
  sections: [
    {
      id: "abschnitt-1",
      title: "Titel des Abschnitts",
      svg: '<svg …>…</svg>',    // inline SVG-Illustration (Fallback)
      // ODER externes legales Bild (lokal in assets/, mit Quellenangabe):
      media: { src: "assets/bild.jpg", alt: "Beschreibung", source: "Titel, Urheber, Lizenz – Quelle" },
      card: "<h3>…</h3><p>…</p>", // HTML der Lernkarte
      question: {
        q: "Frage?",
        options: ["Antwort A", "Antwort B", "Antwort C"],
        correct: 0,             // Index der richtigen Antwort (0–2)
        why: "Sofort-Feedback bei richtiger Antwort",
        hints: ["Stufe 1: allgemeiner Tipp", "Stufe 2: konkreter", "Stufe 3: fast die Lösung"]
      }
    }
    // 4–6 Abschnitte …
  ]
}
```

2. Speichern, committen, pushen – die Kachel erscheint automatisch in der richtigen Jahrgangsgruppe. Fertig.

## GitHub Pages aktivieren (einmalig, bereits eingerichtet)

1. Repo auf GitHub pushen (`main`-Branch).
2. **Settings → Pages → Build and deployment → Source: „Deploy from a branch“** → Branch **`main`**, Folder **`/` (root)** → **Save**.
3. App läuft dann unter `https://<nutzer>.github.io/chemie/` – jeder Push auf `main` deployed automatisch neu.

## Versionshistorie

| Version | Änderung |
|---|---|
| v1.3.2 | **Format-Tags fix** (`<b>` in Antworten rendert korrekt, Allowlist-Sanitizer `richText()`, XSS-sicher) + **SVG-Clipping fix**: `overflow: visible` – Text wird nicht mehr am Bildrand abgeschnitten |
| v1.3.1 | **KI-Haftungshinweis** auf Startseite, in der Fußzeile und hier im README: Inhalte KI-unterstützt erstellt, ohne Gewähr auf Richtigkeit, nur Übungsanregung |
| v1.3.0 | **Scheitern möglich**: max. 2 Fehlversuche pro Frage – danach wird die Lösung angezeigt und der Abschnitt als „⚠ noch üben" markiert; Sterne = schwächster Abschnitt (3 = erster Versuch ohne Hilfe, −1 pro Hilfe/Fehlversuch). CSP-Meta-Tag gegen XSS; Security-Review (siehe unten) |
| v1.2.0 | **Alle Themen mit echten Bildern**: 31/40 Abschnitte mit legalen Wikimedia-Commons-Bildern (lokal in `assets/`, Quellenangabe in App + README, Zuordnung in `media.js`); „Erstellt mit Mistral Large 4 (KI)“ in Fußzeile + README; SW cached alle Assets (manifest.json) |
| v1.1.1 | Thema **Salze**: legale Wikimedia-Commons-Bilder lokal eingebunden (mit Lizenzangabe in App + README); SVG-Überläufe gefixt |
| v1.1.0 | Erweiterung auf **Klasse 5–10** nach Kerncurriculum Niedersachsen (Oberschule): 10 Themen in 3 Jahrgangsgruppen (5–6: Labor-Start, Stoffe, Trennen · 7–8: Brenner, Teilchenmodell, Reaktion/Feuer · 9–10: Atombau/PSE, Salze, Säuren/Basen, Organik); Startseite nach Jahrgängen sortiert; Suche blendet passende Gruppen aus |
| v1.0.0 | Erstveröffentlichung Klasse 7: 6 Themen mit Lernpfaden, Hash-Routing, localStorage, Offline-Modus |

Globale App-Version: `APP_VERSION` in `app.js`. Pro Thema: `version` in `topics.js`.

## Sicherheit (statische App)

- **Keine externen Aufrufe:** die App lädt nur Dateien vom eigenen Repo (GitHub Pages) – keine APIs, kein Tracking, keine Cookies
- **Keine personenbezogenen Daten:** Fortschritt liegt nur in `localStorage` des jeweiligen Geräts
- **Content-Security-Policy** als Meta-Tag in `index.html`: nur `script-src 'self'` (keine Inline-Skripte), `img-src 'self' data:`, `object-src 'none'`, `base-uri 'none'`, `form-action 'none'` – verhindert XSS, falls Inhalte einmal manipuliert würden
- **Eingaben werden escaped:** alle Texte aus `topics.js`/`media.js` laufen durch `esc()`, bevor sie ins DOM kommen; Hash-Routing wird nie ungeprüft ins HTML geschrieben
- **Service Worker** cached nur same-origin GETs
- Hinweis: GitHub Pages erlaubt keine eigenen HTTP-Header – das CSP-Meta-Tag ist hier das wirksamste Mittel

## Lizenz

GPL-3.0 – siehe `LICENSE`.
