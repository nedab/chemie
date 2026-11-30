# 🧪 Chemie Klasse 7 – Lern-App

Statische, client-seitige Lern-Web-App für **Chemie in der 7. Klasse (Oberschule Niedersachsen)**.
Vanille HTML/CSS/JavaScript – **kein Build-Schritt, keine Frameworks, keine npm-Pakete**. Nach dem ersten Laden komplett **offline nutzbar** (Service Worker). Fortschritt wird pro Gerät in `localStorage` gespeichert.

## Live testen

Nach dem Aktivieren von GitHub Pages (siehe unten):

**https://nedab.github.io/chemie/**

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Einstieg, lädt `styles.css`, `topics.js`, `app.js` |
| `styles.css` | komplettes Styling (kinderfest, iPad 2 Spalten / Handy 1 Spalte) |
| `topics.js` | **alle Lerninhalte als Datenobjekte** (6 Themen, je 4–6 Abschnitte mit Lernkarte, SVG, Frage + 3 Hilfestufen) |
| `app.js` | Logik: Hash-Routing, Rendering, Quiz, Hilfen, localStorage-Fortschritt, `APP_VERSION` |
| `sw.js` | Service Worker fürs Offline-Laden |

## Tiefe Links (Hash-Routing, direkt aufrufbar, QR-Code-tauglich)

| URL-Format | Ziel |
|---|---|
| `https://nedab.github.io/chemie/#/` | Startseite mit allen Themen-Kacheln + Suche |
| `…/#/thema/<topic-id>` | Themen-Übersicht (z. B. `…/#/thema/brenner`) |
| `…/#/thema/<topic-id>/<abschnitt-id>` | einzelner Abschnitt (z. B. `…/#/thema/brenner/anjuenden`) |
| `…/#/thema/<topic-id>/abschluss` | Abschlussseite mit Sternen |

Topic-IDs: `stoffeigenschaften`, `sicherheit`, `brenner`, `ghs`, `trennmethoden`, `feuer`

Beim Neuladen bleibt die Position erhalten (alles clientseitig über `location.hash`).

## Neues Thema hinzufügen (in `topics.js`)

1. Ein Objekt in das Array `TOPICS` kopieren und anpassen:

```js
{
  id: "mein-thema",            // nur Kleinbuchstaben/Bindestriche – wird Teil der URL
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

2. Speichern, committen, pushen – die Startseite rendert die Kachel automatisch. Fertig.

## GitHub Pages aktivieren (einmalig)

1. Repo auf GitHub pushen (`main`-Branch).
2. Auf GitHub: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“** → Branch **`main`**, Folder **`/` (root)** → **Save**.
3. Wenige Minuten warten – die App ist dann unter `https://<nutzer>.github.io/chemie/` erreichbar (grüner Haken unter Settings → Pages).

## Versionshistorie

| Version | Änderung |
|---|---|
| v1.0.0 | Erstveröffentlichung: 6 Themen (Stoffeigenschaften & Aggregatzustände, Sicherheit im Chemieraum, Gasbrenner, GHS-Symbole, Stofftrennmethoden, Feuer & Verbrennung), je 4–6 Abschnitte mit Lernkarten, Fragen, 3-stufigen Hilfen, Sternen, localStorage-Fortschritt, Suche, Hash-Routing, Offline-Modus |

Globale App-Version: `APP_VERSION` in `app.js`. Pro Thema: `version` in `topics.js`.

## Lizenz

GPL-3.0 – siehe `LICENSE`.
