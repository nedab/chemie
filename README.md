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

**Grafiken:** Alle Icons und Illustrationen sind **selbst erstellte inline SVGs** (keine externen Dateien, keine urheberrechtlich geschützten Bilder, keine Quellenangabe nötig, offline-sicher). Falls später echte Fotos/GIFs gewünscht sind: nur freie Lizenzen (z. B. Wikimedia Commons CC-BY/CC0) mit Quellenangabe – dann aber nicht mehr offline.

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
      svg: '<svg …>…</svg>',    // inline SVG-Illustration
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
| v1.1.0 | Erweiterung auf **Klasse 5–10** nach Kerncurriculum Niedersachsen (Oberschule): 10 Themen in 3 Jahrgangsgruppen (5–6: Labor-Start, Stoffe, Trennen · 7–8: Brenner, Teilchenmodell, Reaktion/Feuer · 9–10: Atombau/PSE, Salze, Säuren/Basen, Organik); Startseite nach Jahrgängen sortiert; Suche blendet passende Gruppen aus |
| v1.0.0 | Erstveröffentlichung Klasse 7: 6 Themen mit Lernpfaden, Hash-Routing, localStorage, Offline-Modus |

Globale App-Version: `APP_VERSION` in `app.js`. Pro Thema: `version` in `topics.js`.

## Lizenz

GPL-3.0 – siehe `LICENSE`.
