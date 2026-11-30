/* ==========================================================================
 * topics.js – Alle Lerninhalte der App "Chemie Klasse 7" als Datenobjekte.
 *
 * So fügst du später ein NEUES Thema hinzu:
 *   1. Ein Objekt in das Array TOPICS kopieren und anpassen:
 *      - id: kurz, nur Kleinbuchstaben/Zahlen/Bindestriche (wird Teil der URL)
 *      - version: z. B. "v1.2" (steht klein auf der Kachel)
 *      - title, subtitle, keywords (für die Suche), icon (inline SVG)
 *      - sections: Array aus 4–6 Abschnitten
 *   2. Jeder Abschnitt braucht:
 *      - id, title
 *      - svg: inline SVG-Illustration (String)
 *      - card: HTML-Text der Lernkarte
 *      - question: { q, options[3], correct (Index 0–2), why, hints[3] }
 *   3. Fertig – die Startseite rendert die Kachel automatisch.
 * ========================================================================== */

const TOPICS = [
  /* ---------------------------------------------------------------- 1 */
  {
    id: "stoffeigenschaften",
    version: "v1.0",
    title: "Stoffeigenschaften & Aggregatzustände",
    subtitle: "Teilchenmodell, Zustände & Übergänge",
    keywords: "stoffe eigenschaften aggregatzustände teilchenmodell teilchen fest flüssig gasförmig schmelzen erstarren verdampfen kondensieren wasser eis dampf dichte schmelzpunkt siedepunkt löslichkeit reinstoff gemisch",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 6h14M28 6v16L13 47a7 7 0 0 0 6 10h26a7 7 0 0 0 6-10L36 22V6"/><circle cx="26" cy="46" r="3" fill="currentColor" stroke="none"/><circle cx="37" cy="50" r="2.5" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "teilchenmodell",
        title: "Das Teilchenmodell",
        svg: '<svg viewBox="0 0 220 110"><rect x="5" y="5" width="210" height="100" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/><g fill="#0284c7"><circle cx="45" cy="35" r="9"/><circle cx="90" cy="70" r="9"/><circle cx="140" cy="40" r="9"/><circle cx="180" cy="75" r="9"/><circle cx="65" cy="85" r="9"/><circle cx="160" cy="85" r="7"/></g><g stroke="#0284c7" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M45 35 l14 -8"/><path d="M90 70 l-16 10"/><path d="M140 40 l18 12"/></g></svg>',
        card: "<h3>Alles besteht aus kleinsten Teilchen</h3><p>Jeder Stoff besteht aus <b>winzigen Teilchen</b>. Diese Teilchen bewegen sich die ganze Zeit – auch wenn du die Bewegung nicht siehst.</p><p>Zwischen den Teilchen ist <b>leerer Raum</b>. Je <b>wärmer</b> es ist, desto <b>schneller</b> bewegen sich die Teilchen.</p>",
        question: {
          q: "Woraus bestehen alle Stoffe?",
          options: ["Aus kleinsten Teilchen, die sich ständig bewegen", "Aus reiner Luft", "Aus hartem Stein"],
          correct: 0,
          why: "Genau! Das Teilchenmodell sagt: Jeder Stoff besteht aus winzigen Teilchen, die sich ständig bewegen.",
          hints: [
            "Schau dir die Abbildung an: Alles ist aus kleinen Kugeln aufgebaut.",
            "Die Kugeln in der Abbildung bewegen sich – sie liegen nicht still auf dem Platz.",
            "Alle Stoffe bestehen aus kleinsten Teilchen. Diese Teilchen bewegen sich die ganze Zeit."
          ]
        }
      },
      {
        id: "aggregatzustaende",
        title: "Fest, flüssig, gasförmig",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" font-size="11" text-anchor="middle" fill="#17324d"><rect x="5" y="25" width="65" height="75" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><g fill="#38bdf8"><circle cx="22" cy="45" r="6"/><circle cx="38" cy="45" r="6"/><circle cx="54" cy="45" r="6"/><circle cx="22" cy="62" r="6"/><circle cx="38" cy="62" r="6"/><circle cx="54" cy="62" r="6"/><circle cx="22" cy="79" r="6"/><circle cx="38" cy="79" r="6"/><circle cx="54" cy="79" r="6"/></g><text x="37" y="16">fest</text><rect x="78" y="45" width="65" height="55" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/><g fill="#3b82f6"><circle cx="95" cy="80" r="6"/><circle cx="112" cy="88" r="6"/><circle cx="128" cy="78" r="6"/><circle cx="100" cy="68" r="6"/><circle cx="122" cy="66" r="6"/></g><text x="110" y="36">flüssig</text><rect x="151" y="10" width="65" height="90" rx="8" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/><g fill="#f87171"><circle cx="168" cy="28" r="5"/><circle cx="196" cy="42" r="5"/><circle cx="172" cy="62" r="5"/><circle cx="200" cy="80" r="5"/><circle cx="185" cy="50" r="5"/></g><text x="183" y="102" font-size="10">gasförmig</text></g></svg>',
        card: "<h3>Die drei Aggregatzustände</h3><p><b>Fest:</b> Die Teilchen sitzen eng in einem Gitter und schwingen nur an ihrem Platz (z. B. Eis).</p><p><b>Flüssig:</b> Die Teilchen liegen eng beieinander, können sich aber verschieben (z. B. Wasser).</p><p><b>Gasförmig:</b> Die Teilchen sind weit auseinander und fliegen schnell durch den Raum (z. B. Wasserdampf).</p>",
        question: {
          q: "In welchem Zustand sind die Teilchen am weitesten voneinander entfernt?",
          options: ["Gasförmig", "Fest", "Flüssig"],
          correct: 0,
          why: "Richtig! Im gasförmigen Zustand sind die Teilchen weit auseinander und bewegen sich sehr schnell.",
          hints: [
            "Schau dir die drei Kästchen in der Abbildung an. Wo sind die Kugeln am weitesten verteilt?",
            "Beim festen Stoff sitzen die Teilchen eng im Gitter, bei der Flüssigkeit liegen sie eng am Boden.",
            "Gasförmig: die Teilchen fliegen frei im ganzen Raum – deshalb ist der Abstand am größten."
          ]
        }
      },
      {
        id: "schmelzen-erstarren",
        title: "Schmelzen & Erstarren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><text x="55" y="100" font-size="12" fill="#17324d">🧊 fest</text><text x="165" y="100" font-size="12" fill="#17324d">💧 flüssig</text><path d="M85 55 h50" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><path d="M128 48 l10 7 -10 7" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="110" y="35" font-size="12" fill="#b45309">erwärmen →</text><g fill="#38bdf8"><path d="M45 30 l6 12 12 2 -9 9 2 13 -11 -6 -11 6 2 -13 -9 -9 12 -2z"/></g><g fill="#3b82f6"><circle cx="155" cy="55" r="8"/><circle cx="175" cy="70" r="6"/></g></g></svg>',
        card: "<h3>Übergang fest ↔ flüssig</h3><p>Wird ein fester Stoff <b>erwärmt</b>, schmilzt er bei seiner <b>Schmelztemperatur</b>: fest → flüssig. Beispiel: Eis schmilzt bei <b>0 °C</b>.</p><p>Wird eine Flüssigkeit <b>abgekühlt</b>, erstarrt sie: flüssig → fest. Beispiel: Wasser wird bei 0 °C zu Eis.</p>",
        question: {
          q: "Wie nennt man den Übergang von flüssig zu fest?",
          options: ["Erstarren", "Schmelzen", "Verdampfen"],
          correct: 0,
          why: "Richtig! Flüssig → fest heißt <b>Erstarren</b> (z. B. Wasser wird bei 0 °C zu Eis).",
          hints: [
            "Es geht um den Weg zurück: die Flüssigkeit wird fest.",
            "Der andere Übergang (fest → flüssig) heißt Schmelzen. Wie heißt der umgekehrte Weg?",
            "Flüssig → fest nennt man Erstarren."
          ]
        }
      },
      {
        id: "verdampfen-kondensieren",
        title: "Verdampfen & Kondensieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="30" y="60" width="160" height="40" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="3"/><g fill="#3b82f6"><circle cx="60" cy="85" r="6"/><circle cx="110" cy="90" r="6"/><circle cx="160" cy="82" r="6"/></g><g stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"><path d="M70 50 q5 -10 0 -20"/><path d="M110 48 q5 -10 0 -20"/><path d="M150 50 q5 -10 0 -20"/></g><text x="110" y="18" font-size="12" fill="#64748b">Wasserdampf 💨</text></g></svg>',
        card: "<h3>Übergang flüssig ↔ gasförmig</h3><p>Beim <b>Verdampfen</b> wird eine Flüssigkeit zu Gas: flüssig → gasförmig. Wasser verdampft bei <b>100 °C</b>.</p><p>Beim <b>Kondensieren</b> wird Gas wieder zu Flüssigkeit: gasförmig → flüssig. Beispiel: Wasserdampf an einer kalten Fensterscheibe wird zu Wassertropfen.</p>",
        question: {
          q: "Wasserdampf an einer kalten Scheibe wird zu Tropfen. Wie heißt dieser Vorgang?",
          options: ["Kondensieren", "Verdampfen", "Schmelzen"],
          correct: 0,
          why: "Genau! Gasförmig → flüssig heißt <b>Kondensieren</b>.",
          hints: [
            "Der Dampf (Gas) wird wieder zu Wasser (Flüssigkeit).",
            "Verdampfen ist der Weg flüssig → gasförmig. Gesucht ist der umgekehrte Weg.",
            "Gasförmig → flüssig nennt man Kondensieren."
          ]
        }
      },
      {
        id: "stoffeigenschaften-2",
        title: "Stoffeigenschaften",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="15" y="30" width="55" height="70" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><rect x="80" y="55" width="55" height="45" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="2"/><rect x="145" y="15" width="55" height="85" rx="8" fill="#fee2e2" stroke="#f87171" stroke-width="2"/><text x="42" y="20" font-size="11" text-anchor="middle" fill="#17324d">hart</text><text x="107" y="45" font-size="11" text-anchor="middle" fill="#17324d">gelb</text><text x="172" y="105" font-size="11" text-anchor="middle" fill="#17324d">heiß</text></g></svg>',
        card: "<h3>So erkennst du Stoffe</h3><p>Jeder Stoff hat typische <b>Stoffeigenschaften</b>, an denen du ihn erkennst: z. B. <b>Schmelzpunkt</b>, <b>Siedepunkt</b>, <b>Dichte</b>, <b>Löslichkeit</b> in Wasser, Farbe, Geruch, Härte, elektrische Leitfähigkeit.</p><p>Reines Wasser siedet zum Beispiel immer bei <b>100 °C</b> – egal wie viel Wasser du hast.</p>",
        question: {
          q: "Was ist eine Stoffeigenschaft?",
          options: ["Zum Beispiel der Schmelzpunkt eines Stoffes", "Die Farbe des Tisches im Raum", "Die Größe des Klassenzimmers"],
          correct: 0,
          why: "Richtig! Schmelzpunkt, Siedepunkt, Dichte oder Löslichkeit sind typische Stoffeigenschaften.",
          hints: [
            "Eine Stoffeigenschaft gehört zum Stoff selbst – nicht zum Raum oder zum Tisch.",
            "Tischfarbe und Raumgröße beschreiben etwas anderes, nicht den Stoff.",
            "Zum Stoff gehören zum Beispiel Schmelzpunkt und Siedepunkt – das sind Stoffeigenschaften."
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- 2 */
  {
    id: "sicherheit",
    version: "v1.0",
    title: "Sicherheit im Chemieraum",
    subtitle: "Regeln, Schutzausrüstung & Unfälle",
    keywords: "sicherheit chemieraum regeln schutzbrille haare binden unfall augendusche glasbruch essen trinken rennen labor verhalten notfall",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5l21 8v15c0 15-9.5 25.5-21 31C20.5 53.5 11 43 11 28V13z"/><path d="M22 32l7 7 14-15"/></svg>',
    sections: [
      {
        id: "regeln",
        title: "Die wichtigsten Regeln",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="10" y="10" width="200" height="90" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/><g stroke="#16a34a" stroke-width="4" stroke-linecap="round"><path d="M25 32l6 6 10-12"/><path d="M25 55l6 6 10-12"/><path d="M25 78l6 6 10-12"/></g><g stroke="#17324d" stroke-width="4" stroke-linecap="round"><path d="M55 32h130"/><path d="M55 55h110"/><path d="M55 78h120"/></g></g></svg>',
        card: "<h3>Merke dir diese Regeln</h3><p>Im Chemieraum gilt: <b>Nicht rennen</b>, <b>nichts essen und trinken</b>, <b>nur erlaubte Versuche</b> machen und immer die Anweisungen der Lehrkraft befolgen.</p><p>Frage lieber einmal zu viel nach, bevor etwas schiefgeht!</p>",
        question: {
          q: "Was ist im Chemieraum verboten?",
          options: ["Essen und Trinken", "Fragen stellen", "Mit Schutzbrille arbeiten"],
          correct: 0,
          why: "Richtig! Im Chemieraum darfst du nicht essen und nicht trinken – Chemikalien könnten auf dem Essen landen.",
          hints: [
            "Überlege: Was könnte gefährlich sein, wenn Chemikalien in der Nähe sind?",
            "Fragen stellen und eine Schutzbrille tragen sind erlaubt – sogar erwünscht.",
            "Essen und Trinken sind im Chemieraum verboten."
          ]
        }
      },
      {
        id: "schutzbrille",
        title: "Die Schutzbrille",
        svg: '<svg viewBox="0 0 220 110"><g fill="none" stroke="#0284c7" stroke-width="5"><circle cx="75" cy="55" r="26"/><circle cx="145" cy="55" r="26"/><path d="M101 55h18M49 55H20M171 55h29"/></g><path d="M75 55 q0 -8 8 -8" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
        card: "<h3>Schutzbrille aufsetzen!</h3><p>Bei <b>jedem Versuch mit Chemikalien</b> trägst du eine <b>Schutzbrille</b>. Ein Spritzer in den Augen kann sehr gefährlich sein.</p><p>Die Brille schützt deine Augen – auch wenn der Versuch harmlos aussieht.</p>",
        question: {
          q: "Wann trägst du im Chemieraum eine Schutzbrille?",
          options: ["Immer bei Versuchen mit Chemikalien", "Nur wenn es draußen regnet", "Nie, sie ist unbequem"],
          correct: 0,
          why: "Genau! Bei Versuchen mit Chemikalien ist die Schutzbrille Pflicht – sie schützt deine Augen.",
          hints: [
            "Überlege: Wovor sollen die Augen geschützt werden?",
            "Regen hat mit dem Chemieraum nichts zu tun.",
            "Immer bei Versuchen mit Chemikalien gehört die Schutzbrille auf die Nase."
          ]
        }
      },
      {
        id: "haare-kleidung",
        title: "Haare binden & richtige Kleidung",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="70" cy="45" r="22" fill="#fcd9b8" stroke="#17324d" stroke-width="3"/><path d="M48 45 a22 22 0 0 1 44 0" fill="#7c4a21"/><rect x="95" y="25" width="90" height="60" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M115 25 v-8 h50 v8" stroke="#0284c7" stroke-width="3" fill="none"/><text x="140" y="62" font-size="12" fill="#075985">langer Kittel</text><path d="M40 90 q30 -18 60 0" stroke="#dc2626" stroke-width="4" fill="none" stroke-linecap="round"/><text x="70" y="105" font-size="11" fill="#dc2626">Haare zusammenbinden!</text></g></svg>',
        card: "<h3>So bist du sicher angezogen</h3><p><b>Lange Haare</b> bindest du immer zusammen – besonders am Gasbrenner! Trag einen <b>langen Kittel</b> und <b>geschlossene Schuhe</b>.</p><p>Lange Ärmel rollst du hoch, damit nichts in die Flamme hängt.</p>",
        question: {
          q: "Warum bindest du lange Haare im Chemieraum zusammen?",
          options: ["Damit die Haare nicht in die Flamme oder in Chemikalien geraten", "Damit sie besser aussehen", "Weil es Pflicht beim Friseur ist"],
          correct: 0,
          why: "Richtig! Offene Haare können Feuer fangen oder in Chemikalien hängen – deshalb immer zusammenbinden.",
          hints: [
            "Überlege: Wo sind im Chemieraum Gefahren für Haare?",
            "Es geht um Sicherheit, nicht um das Aussehen.",
            "Haare können in die Brennerflamme geraten oder Chemikalien aufnehmen – deshalb zusammenbinden."
          ]
        }
      },
      {
        id: "glasbruch",
        title: "Glasbruch & Scherben",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><path d="M60 30 L95 30 L85 95 L70 95 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M95 30 l25 20 -18 8" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><g stroke="#dc2626" stroke-width="4" stroke-linecap="round"><path d="M150 70 l10 -14 M160 84 l16 -6 M138 88 l4 -18"/></g><circle cx="175" cy="60" r="14" fill="none" stroke="#dc2626" stroke-width="4"/><path d="M165 50 l20 20" stroke="#dc2626" stroke-width="4"/></g></svg>',
        card: "<h3>Wenn Glas kaputt geht</h3><p>Fasse <b>Scherben niemals mit bloßen Händen</b> an! Melde den Glasbruch sofort der Lehrkraft. Sie räumt die Scherben mitGeeignetem Gerät weg.</p><p>Bis dahin: Abstand halten und andere warnen.</p>",
        question: {
          q: "Ein Glas fällt herunter und zerbricht. Was tust du?",
          options: ["Sofort die Lehrkraft rufen und die Scherben nicht anfassen", "Die Scherben schnell selbst aufheben", "Nichts – ist ja nur Glas"],
          correct: 0,
          why: "Genau! Glasbruch meldest du sofort. Anfassen darfst du die Scherben nicht – Verletzungsgefahr!",
          hints: [
            "Überlege: Was ist an scharfen Glasscherben gefährlich?",
            "Selbst aufheben ist gefährlich – wer kennt sich mit dem Aufräumen aus?",
            "Sofort die Lehrkraft rufen und die Scherben liegen lassen."
          ]
        }
      },
      {
        id: "unfall-auge",
        title: "Unfall: Spritzer im Auge",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><circle cx="60" cy="55" r="26" fill="none" stroke="#0284c7" stroke-width="4"/><circle cx="60" cy="55" r="9" fill="#0284c7"/><g stroke="#38bdf8" stroke-width="4" stroke-linecap="round"><path d="M110 20 q10 15 0 30 q-10 15 0 30"/><path d="M135 20 q10 15 0 30 q-10 15 0 30"/><path d="M160 20 q10 15 0 30 q-10 15 0 30"/></g><text x="135" y="105" font-size="11" text-anchor="middle" fill="#075985">Augendusche: viel Wasser!</text></g></svg>',
        card: "<h3>Spritzer im Auge oder auf der Haut</h3><p>Spüle die Stelle <b>sofort mit viel Wasser</b> – am besten an der <b>Augendusche</b> – und rufe die Lehrkraft. <b>Nicht reiben!</b></p><p>Bei Chemikalien auf der Kleidung: Kleidung schnell ausziehen und die Haut mit Wasser spülen.</p>",
        question: {
          q: "Ein Spritzer Chemikalie gelangt ins Auge. Was tust du zuerst?",
          options: ["Sofort mit viel Wasser an der Augendusche spülen und die Lehrkraft rufen", "Das Auge fest reiben", "Abwarten, wird schon wieder"],
          correct: 0,
          why: "Richtig! Sofort mit viel Wasser spülen (Augendusche) und die Lehrkraft rufen. Nie reiben!",
          hints: [
            "Überlege: Was spült einen Spritzer am besten weg?",
            "Reiben verteilt die Chemikalie nur – das schadet dem Auge.",
            "Sofort mit viel Wasser an der Augendusche spülen und die Lehrkraft rufen."
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- 3 */
  {
    id: "brenner",
    version: "v1.0",
    title: "Umgang mit dem Gasbrenner",
    subtitle: "Aufbau, Flamme & richtiges Anzünden",
    keywords: "gasbrenner brenner gas hahn luft luftregelung zünden zündholz streichholz flamme blau gelb rauchend anzünden ausschalten sicherheit bunsen",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 4c7 11 15 17 15 29a15 15 0 1 1-30 0C17 21 25 15 32 4z"/><path d="M32 30c3 5 6 8 6 13a6 6 0 1 1-12 0c0-5 3-8 6-13z"/></svg>',
    sections: [
      {
        id: "aufbau",
        title: "Aufbau des Gasbrenners",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="95" y="45" width="30" height="55" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="3"/><rect x="88" y="28" width="44" height="18" rx="6" fill="#64748b" stroke="#475569" stroke-width="3"/><circle cx="110" cy="98" r="9" fill="#475569"/><path d="M125 98 h30" stroke="#475569" stroke-width="5" stroke-linecap="round"/><text x="168" y="102" font-size="11" fill="#17324d">Gashahn</text><text x="140" y="30" font-size="11" fill="#17324d">Luftregelung</text><path d="M70 28 h-25" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><text x="8" y="24" font-size="11" fill="#b45309">Gas</text></g></svg>',
        card: "<h3>Die drei wichtigen Teile</h3><p>Unten sitzt der <b>Gashahn</b> – damit drehst du das Gas auf und zu. Oben am Rohr ist die <b>Luftregelung</b> (eine drehbare Manschette) – damit kommt mehr oder weniger Luft in die Flamme.</p>",
        question: {
          q: "Wo drehst du das Gas am Brenner auf und zu?",
          options: ["Am Gashahn unten am Brenner", "An der Luftregelung oben am Rohr", "Am Fenstergriff"],
          correct: 0,
          why: "Richtig! Der Gashahn sitzt unten am Brenner und regelt die Gaszufuhr.",
          hints: [
            "Schau in der Abbildung nach: wo ist der Gasanschluss?",
            "Die Luftregelung oben regelt die Luft, nicht das Gas.",
            "Unten am Brenner sitzt der Gashahn für das Gas."
          ]
        }
      },
      {
        id: "flammen",
        title: "Blaue und gelbe Flamme",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M60 90c-12-16-4-28 0-40 4 12 12 24 0 40z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><text x="60" y="105" font-size="11" fill="#b45309">gelb: wenig Luft</text><path d="M150 90c-14-18-5-32 0-46 5 14 14 28 0 46z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/><path d="M150 90c-6-9-2-16 0-23 2 7 6 14 0 23z" fill="#93c5fd"/><text x="150" y="105" font-size="11" fill="#1d4ed8">blau: viel Luft, heiß!</text></g></svg>',
        card: "<h3>Zwei Flammenarten</h3><p><b>Gelbe Flamme</b> (Luftregelung zu): wenig Luft, rußt, weniger heiß, gut sichtbar.</p><p><b>Blaue Flamme</b> (Luftregelung auf): viel Luft, <b>sehr heiß</b>, leiser, fast unsichtbar – deshalb besonders aufpassen!</p>",
        question: {
          q: "Welche Flamme ist heißer?",
          options: ["Die blaue Flamme (viel Luft)", "Die gelbe Flamme (wenig Luft)", "Beide sind gleich heiß"],
          correct: 0,
          why: "Richtig! Die blaue Flamme bekommt viel Luft und ist deshalb viel heißer als die gelbe.",
          hints: [
            "Vergleiche die beiden Flammen in der Abbildung – welche sieht stärker aus?",
            "Die gelbe Flamme bekommt wenig Luft und rußt.",
            "Viel Luft = blaue Flamme = sehr heiß."
          ]
        }
      },
      {
        id: "anjuenden",
        title: "Richtig anzünden",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><g stroke="#94a3b8" stroke-width="8" stroke-linecap="round"><path d="M90 90 v-40"/></g><rect x="82" y="46" width="16" height="8" rx="3" fill="#64748b"/><path d="M90 40c-5-8 2-14 0-20 4 6 8 10 0 20z" fill="#f59e0b"/><rect x="140" y="70" width="34" height="10" rx="3" fill="#a16207" transform="rotate(-30 140 70)"/><path d="M168 48 l6 -8 4 10z" fill="#fbbf24"/><text x="60" y="20" font-size="11" fill="#17324d">1. Gas auf</text><text x="140" y="30" font-size="11" fill="#17324d">2. Zündholz dran</text><text x="40" y="105" font-size="11" fill="#17324d">3. Luft einstellen</text></g></svg>',
        card: "<h3>Die richtige Reihenfolge</h3><p><b>1.</b> Gas am Hahn <b>aufdrehen</b>. <b>2.</b> Zündholz oder Feuerzeug an die obere Öffnung halten – die Flamme zündet. <b>3.</b> Luftregelung so einstellen, dass die Flamme <b>blau</b> wird.</p><p>Haare immer gebunden, Ärmel hochgekrempelt!</p>",
        question: {
          q: "In welcher Reihenfolge zündest du den Gasbrenner an?",
          options: ["Erst Gas aufdrehen, dann Zündholz an die Öffnung halten", "Erst Zündholz anmachen, dann Gas aufdrehen", "Einfach draufdrücken"],
          correct: 0,
          why: "Richtig! Erst Gas aufdrehen, dann das Zündholz dranhalten – so zündet die Flamme sicher.",
          hints: [
            "Überlege: Was muss zuerst da sein, damit eine Flamme zünden kann?",
            "Wenn du zuerst das Streichholz anmachst und dann Gas aufdrehst, kann ein großes Gas-Luft-Gemisch entstehen – gefährlich!",
            "Richtig ist: erst Gas aufdrehen, dann Zündholz an die Öffnung halten."
          ]
        }
      },
      {
        id: "sicher-arbeiten",
        title: "Sicher am Brenner arbeiten",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="110" cy="55" r="40" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/><path d="M110 30c-8 12-14 18-14 27a14 14 0 1 0 28 0c0-9-6-15-14-27z" fill="#f59e0b"/><path d="M80 85 q30 18 60 0" stroke="#dc2626" stroke-width="4" fill="none" stroke-dasharray="6 6"/><text x="110" y="108" font-size="11" fill="#dc2626">Abstand halten – nie allein brennen lassen!</text></g></svg>',
        card: "<h3>Wichtige Sicherheitsregeln</h3><p>Den Brenner <b>niemals unbeaufsichtigt</b> brennen lassen! Brennbare Dinge (Papier, Haare, Ärmel) immer <b>weit weg</b> von der Flamme halten.</p><p>Die blaue Flamme ist fast unsichtbar – immer damit rechnen, dass sie brennt!</p>",
        question: {
          q: "Darf der Gasbrenner allein weiterbrennen, während du etwas holst?",
          options: ["Nein, niemals unbeaufsichtigt lassen", "Ja, das ist kein Problem", "Ja, aber nur für 5 Minuten"],
          correct: 0,
          why: "Richtig! Ein brennender Brenner darf nie allein gelassen werden – das ist die wichtigste Regel.",
          hints: [
            "Überlege: Was kann passieren, wenn niemand aufpasst?",
            "Auch 5 Minuten allein können zu viel sein.",
            "Nein – ein Brenner darf niemals unbeaufsichtigt brennen."
          ]
        }
      },
      {
        id: "ausschalten",
        title: "Ausschalten & Aufräumen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="90" y="40" width="40" height="60" rx="8" fill="#94a3b8" stroke="#475569" stroke-width="3"/><circle cx="110" cy="92" r="10" fill="none" stroke="#dc2626" stroke-width="4"/><path d="M103 85 l14 14 M117 85 l-14 14" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><text x="110" y="25" font-size="12" fill="#dc2626">Gas zudrehen!</text><text x="110" y="108" font-size="11" fill="#17324d">Kontrollieren: Flamme wirklich aus?</text></g></svg>',
        card: "<h3>So machst du alles richtig zu</h3><p>Zum Ausschalten drehst du das <b>Gas am Hahn zu</b>. Dann kontrollierst du: Ist die Flamme wirklich aus? Danach Hände waschen und den Platz sauber hinterlassen.</p>",
        question: {
          q: "Wie schaltest du den Gasbrenner richtig aus?",
          options: ["Gas am Hahn zudrehen und kontrollieren, dass die Flamme aus ist", "Wasser auf die Flamme gießen", "Den Brenner umwerfen"],
          correct: 0,
          why: "Richtig! Gas am Hahn zudrehen und nachsehen, ob die Flamme aus ist. Niemals Wasser oder Umwerfen!",
          hints: [
            "Wasser auf einen Gasbrenner ist gefährlich – was bleibt übrig?",
            "Umwerfen ist lebensgefährlich. Das Gas muss wo abgedreht werden?",
            "Gas am Hahn zudrehen und prüfen, dass keine Flamme mehr brennt."
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- 4 */
  {
    id: "ghs",
    version: "v1.0",
    title: "GHS-Gefahrensymbole",
    subtitle: "Die roten Rauten verstehen",
    keywords: "ghs gefahrensymbole piktogramme warnhinweise chemikalien flamme totenkopf ausrufezeichen korrosion ätzend umwelt gasflasche explosion giftig warnung schild",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"><path d="M32 4L60 32 32 60 4 32z"/><path d="M32 20v14" stroke-linecap="round"/><circle cx="32" cy="43" r="2.5" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "was-ist-ghs",
        title: "Was bedeuten die Symbole?",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><g transform="translate(15,15)"><path d="M35 0L70 35 35 70 0 35z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M35 18v22" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><circle cx="35" cy="52" r="4" fill="#dc2626"/></g><text x="35" y="105" font-size="11" text-anchor="middle" fill="#17324d">rote Raute</text><g transform="translate(90,25) scale(.8)"><path d="M35 0L70 35 35 70 0 35z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M35 14c-8 12-14 18-14 26a14 14 0 1 0 28 0c0-8-6-14-14-26z" fill="#dc2626"/></g><g transform="translate(150,25) scale(.8)"><path d="M35 0L70 35 35 70 0 35z" fill="#fff" stroke="#dc2626" stroke-width="5"/><circle cx="35" cy="35" r="14" fill="none" stroke="#dc2626" stroke-width="5"/><path d="M35 25v12" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/></g></g></svg>',
        card: "<h3>Warnschilder auf Chemikalien</h3><p>Gefährliche Chemikalien tragen ein <b>GHS-Piktogramm</b>: eine <b>rote Raute mit weißem Hintergrund</b> und schwarzem Symbol. Daran erkennst du sofort: <b>Achtung, Gefahr!</b></p><p>Immer lesen, bevor du eine Flasche öffnest!</p>",
        question: {
          q: "Woran erkennst du ein GHS-Gefahrensymbol?",
          options: ["An der roten Raute mit weißem Hintergrund", "An einem blauen Kreis", "An einem grünen Quadrat"],
          correct: 0,
          why: "Richtig! GHS-Symbole sind rote Rauten mit weißem Hintergrund und schwarzem Piktogramm.",
          hints: [
            "Schau dir die Abbildung an: Welche Form und Farbe haben die Schilder?",
            "Blau und Grün sind keine Warnfarben bei GHS.",
            "GHS-Symbole sind immer rote Rauten mit weißem Hintergrund."
          ]
        }
      },
      {
        id: "flamm-explosion",
        title: "Flamme & Explosion",
        svg: '<svg viewBox="0 0 220 110"><g transform="translate(20,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M40 20c-9 13-16 20-16 30a16 16 0 1 0 32 0c0-10-7-17-16-30z" fill="#111"/></g><g transform="translate(120,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><g stroke="#111" stroke-width="4" stroke-linecap="round"><path d="M40 18v44M22 30l36 20M58 30l-36 20"/></g><circle cx="40" cy="40" r="6" fill="#111"/></g></svg>',
        card: "<h3>Entzündlich & explosiv</h3><p><b>Flamme:</b> Der Stoff ist <b>leicht entzündlich</b> – halte ihn von Feuer, Funken und heißen Flächen fern!</p><p><b>Explosion (Stern):</b> Der Stoff kann <b>explodieren</b> – besondere Vorsicht, nicht schütteln oder erhitzen!</p>",
        question: {
          q: "Was bedeutet das Flammen-Symbol auf einer Flasche?",
          options: ["Der Stoff ist leicht entzündlich – von Feuer fernhalten!", "Der Stoff ist besonders lecker", "Die Flasche ist leer"],
          correct: 0,
          why: "Richtig! Die Flamme warnt: leicht entzündlich! Nie in die Nähe von Feuer bringen.",
          hints: [
            "Überlege: Was macht eine Flamme auf einem Warnschild?",
            "Es geht um Gefahr, nicht ums Essen.",
            "Die Flamme bedeutet: leicht entzündlich – Abstand von Feuer und Funken halten."
          ]
        }
      },
      {
        id: "totenkopf-gesundheit",
        title: "Totenkopf & Gesundheitsgefahr",
        svg: '<svg viewBox="0 0 220 110"><g transform="translate(20,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><g fill="#111"><circle cx="40" cy="30" r="17"/><path d="M28 44h24v10a12 8 0 0 1-24 0z"/><circle cx="33" cy="28" r="4" fill="#fff"/><circle cx="47" cy="28" r="4" fill="#fff"/><path d="M36 40h8l-4 5z" fill="#fff"/><path d="M33 54v10M40 54v10M47 54v10" stroke="#fff" stroke-width="3"/></g></g><g transform="translate(120,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M40 18v26" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="56" r="4.5" fill="#111"/></g></svg>',
        card: "<h3>Giftig & gesundheitsschädlich</h3><p><b>Totenkopf:</b> Der Stoff ist <b>giftig</b> – nicht einatmen, nicht verschlucken, nicht auf die Haut kommen lassen!</p><p><b>Ausrufezeichen:</b> Der Stoff kann <b>die Haut oder Augen reizen</b> oder gesundheitsschädlich sein – Schutzbrille und Handschuhe tragen!</p>",
        question: {
          q: "Was bedeutet der Totenkopf auf einem GHS-Symbol?",
          options: ["Der Stoff ist giftig – nicht verschlucken oder einatmen!", "Der Stoff ist ungefährlich", "Die Flasche ist ein Spielzeug"],
          correct: 0,
          why: "Richtig! Der Totenkopf steht für <b>giftig</b> – niemals verschlucken, einatmen oder auf die Haut bringen.",
          hints: [
            "Überlege: Was drückt ein Totenkopf aus?",
            "Ein Totenkopf ist ein Warnzeichen, kein ‚alles gut‘-Zeichen.",
            "Totenkopf = giftig. Niemals essen, trinken oder einatmen!"
          ]
        }
      },
      {
        id: "aetzend-reizend",
        title: "Ätzend & reizend",
        svg: '<svg viewBox="0 0 220 110"><g transform="translate(20,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><g fill="#111"><path d="M25 45 q15 12 30 0 l-6 14 q-9 5 -18 0z"/><circle cx="32" cy="30" r="3"/><circle cx="48" cy="30" r="3"/><path d="M40 52v10" stroke="#111" stroke-width="4" stroke-linecap="round"/></g></g><g transform="translate(120,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M40 20c-6 9-11 13-11 20a11 11 0 1 0 22 0c0-7-5-11-11-20z" fill="#111"/></g></svg>',
        card: "<h3>Ätzend</h3><p><b>Korrosion:</b> Der Stoff <b>ätzt Haut und Augen</b> – Schutzbrille und Handschuhe sind Pflicht! Niemals mit bloßen Händen anfassen.</p><p>Auch Metalle und Kleidung können angegriffen werden.</p>",
        question: {
          q: "Was bedeutet das Symbol ‚Ätzend‘ (Korrosion)?",
          options: ["Der Stoff verätzt Haut und Augen – Schutzbrille und Handschuhe tragen!", "Der Stoff ist zum Trinken", "Der Stoff ist weich wie Watte"],
          correct: 0,
          why: "Genau! Ätzend bedeutet: Haut und Augen werden angegriffen – immer Schutzbrille und Handschuhe!",
          hints: [
            "Überlege: Was kann ‚ätzend‘ mit der Haut machen?",
            "Niemand darf ätzende Stoffe trinken oder anfassen.",
            "Ätzend = Haut und Augen werden verletzt. Schutzbrille und Handschuhe sind Pflicht."
          ]
        }
      },
      {
        id: "umwelt-gas",
        title: "Umwelt & Gasflasche",
        svg: '<svg viewBox="0 0 220 110"><g transform="translate(20,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><g stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"><path d="M22 52 q8 -18 18 -22 q-2 12 -8 20 q10 2 12 8 q-12 8 -22 -6z"/></g><path d="M30 30 l20 26" stroke="#111" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(120,15)"><path d="M40 0L80 40 40 80 0 40z" fill="#fff" stroke="#dc2626" stroke-width="5"/><rect x="30" y="18" width="20" height="40" rx="8" fill="none" stroke="#111" stroke-width="4"/><path d="M35 18 v-6 h10 v6" stroke="#111" stroke-width="4" fill="none"/></g></svg>',
        card: "<h3>Umweltgefährlich & Gas unter Druck</h3><p><b>Umwelt (toter Fisch/Baum):</b> Der Stoff schadet <b>Tieren und Pflanzen</b> – nie in den Abfluss oder in den Restmüll!</p><p><b>Gasflasche:</b> Der Behälter steht <b>unter Druck</b> – nicht erhitzen, nicht fallen lassen.</p>",
        question: {
          q: "Das Symbol mit dem toten Fisch bedeutet:",
          options: ["Umweltgefährlich – nicht in den Abfluss oder die Natur kippen!", "Der Stoff ist gut für Fische", "Man darf damit angeln gehen"],
          correct: 0,
          why: "Richtig! Der tote Fisch warnt: <b>umweltgefährlich</b> – nie in Abfluss, Boden oder Gewässer schütten!",
          hints: [
            "Ein toter Fisch auf einem Warnschild ist kein gutes Zeichen.",
            "Es geht um den Schutz von Tieren und Pflanzen im Wasser und Boden.",
            "Umweltgefährlich heißt: nicht in den Abfluss oder die Natur gelangen lassen."
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- 5 */
  {
    id: "trennmethoden",
    version: "v1.0",
    title: "Stofftrennmethoden",
    subtitle: "Vom Gemisch zum Reinstoff",
    keywords: "trennen trennmethoden gemisch reinstoff sieben filtrieren verdampfen destillieren sedimentieren dekantieren magnetscheidung sieb filter salz sand eisen wasser mischung",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10h48L38 32v18l-12 8V32z"/></svg>',
    sections: [
      {
        id: "reinstoff-gemisch",
        title: "Reinstoff oder Gemisch?",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="10" y="20" width="90" height="75" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><g fill="#0284c7"><circle cx="35" cy="45" r="6"/><circle cx="60" cy="45" r="6"/><circle cx="80" cy="45" r="6"/><circle cx="35" cy="70" r="6"/><circle cx="60" cy="70" r="6"/><circle cx="80" cy="70" r="6"/></g><text x="55" y="108" font-size="11" text-anchor="middle" fill="#17324d">Reinstoff (eine Sorte)</text><rect x="120" y="20" width="90" height="75" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2"/><circle cx="140" cy="45" r="6" fill="#f59e0b"/><circle cx="165" cy="45" r="6" fill="#0284c7"/><circle cx="190" cy="45" r="6" fill="#16a34a"/><circle cx="140" cy="70" r="6" fill="#dc2626"/><circle cx="165" cy="70" r="6" fill="#0284c7"/><circle cx="190" cy="70" r="6" fill="#a855f7"/><text x="165" y="108" font-size="11" text-anchor="middle" fill="#17324d">Gemisch (viele Sorten)</text></g></svg>',
        card: "<h3>Zwei Arten von Stoffen</h3><p>Ein <b>Reinstoff</b> besteht aus nur <b>einer Sorte Teilchen</b> – zum Beispiel reines Wasser oder reines Salz.</p><p>Ein <b>Gemisch</b> enthält <b>mehrere Stoffe</b> – zum Beispiel Salzwasser (Wasser + Salz) oder Sand mit Eisennägeln.</p>",
        question: {
          q: "Was ist ein Reinstoff?",
          options: ["Ein Stoff aus nur einer Sorte Teilchen, z. B. reines Wasser", "Jeder beliebige Stoff", "Ein Gemisch aus allem Möglichen"],
          correct: 0,
          why: "Richtig! Reinstoff = nur eine Sorte Teilchen, zum Beispiel reines Wasser oder reines Kochsalz.",
          hints: [
            "Schau dir die beiden Kästchen in der Abbildung an – wo sind alle Kugeln gleich?",
            "Ein Gemisch hat mehrere Sorten – ein Reinstoff hat nur eine.",
            "Ein Reinstoff besteht aus nur einer Sorte Teilchen."
          ]
        }
      },
      {
        id: "sieben-magnet",
        title: "Sieben & Magnetscheidung",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="15" y="15" width="80" height="12" rx="4" fill="#a16207"/><g stroke="#a16207" stroke-width="3"><path d="M20 27v40M40 27v40M60 27v40M80 27v40"/></g><rect x="15" y="67" width="80" height="8" rx="4" fill="#a16207"/><circle cx="30" cy="85" r="5" fill="#94a3b8"/><circle cx="50" cy="90" r="5" fill="#94a3b8"/><text x="55" y="108" font-size="11" text-anchor="middle" fill="#17324d">Sieben (Korngröße)</text><path d="M150 30 a18 18 0 0 1 0 36 v-36z" fill="#dc2626"/><path d="M150 30 a18 18 0 0 0 0 36z" fill="#fff" stroke="#dc2626" stroke-width="3"/><g fill="#334155"><circle cx="185" cy="80" r="5"/><circle cx="200" cy="88" r="5"/></g><text x="175" y="108" font-size="11" text-anchor="middle" fill="#17324d">Magnet (Eisen)</text></g></svg>',
        card: "<h3>Zwei einfache Methoden</h3><p><b>Sieben:</b> Trennt nach der <b>Korngröße</b> – grobe Teile bleiben im Sieb, feiner Sand fällt durch.</p><p><b>Magnetscheidung:</b> Ein <b>Magnet</b> zieht nur <b>Eisen</b> (und Nickel, Kobalt) aus einem Gemisch – zum Beispiel Eisenspäne aus Sand.</p>",
        question: {
          q: "Womit trennst du Eisenspäne aus Sand?",
          options: ["Mit einem Magneten", "Mit einem Sieb", "Mit Wasser kochen"],
          correct: 0,
          why: "Richtig! Ein Magnet zieht das Eisen aus dem Sand – das nennt man Magnetscheidung.",
          hints: [
            "Überlege: Welche der drei Methoden wirkt auf Eisen?",
            "Ein Sieb trennt nach Größe – Eisen und Sand können gleich groß sein.",
            "Nur der Magnet haftet an Eisen."
          ]
        }
      },
      {
        id: "filtrieren",
        title: "Filtrieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><path d="M60 20h100L120 55v30l-20 12V55z" fill="#fff" stroke="#0284c7" stroke-width="3"/><g fill="#a16207"><circle cx="85" cy="35" r="3"/><circle cx="110" cy="30" r="3"/><circle cx="135" cy="35" r="3"/></g><g fill="#7dd3fc"><circle cx="105" cy="80" r="3"/><circle cx="115" cy="90" r="3"/></g><text x="110" y="108" font-size="11" text-anchor="middle" fill="#17324d">Feststoff bleibt im Filter, Flüssigkeit läuft durch</text></g></svg>',
        card: "<h3>Filtrieren trennt Fest von Flüssig</h3><p>Beim <b>Filtrieren</b> läuft ein Gemisch durch ein <b>Filterpapier</b>: Der <b>unlösliche Feststoff</b> (z. B. Sand, Kaffeepulver) bleibt im Filter hängen, die <b>Flüssigkeit</b> läuft durch.</p>",
        question: {
          q: "Beim Filtrieren bleibt welcher Bestandteil im Filterpapier hängen?",
          options: ["Der unlösliche Feststoff, z. B. Sand", "Das Wasser", "Gar nichts"],
          correct: 0,
          why: "Richtig! Der unlösliche Feststoff bleibt im Filterpapier, die Flüssigkeit (Filtrat) läuft durch.",
          hints: [
            "Schau dir die Abbildung an: Was sammelt sich oben im Trichter?",
            "Das Wasser ist flüssig und passt durch die feinen Poren.",
            "Sand ist fest und unlöslich – er bleibt im Filter hängen."
          ]
        }
      },
      {
        id: "sedimentieren",
        title: "Sedimentieren & Dekantieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="70" y="15" width="80" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><g fill="#a16207"><circle cx="90" cy="80" r="4"/><circle cx="110" cy="84" r="4"/><circle cx="130" cy="80" r="4"/><circle cx="100" cy="74" r="4"/><circle cx="120" cy="75" r="4"/></g><path d="M75 40 h70" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 5"/><text x="110" y="108" font-size="11" text-anchor="middle" fill="#17324d">Schweres setzt sich unten ab</text></g></svg>',
        card: "<h3>Warten, bis es sich setzt</h3><p>Beim <b>Sedimentieren</b> lässt man ein Gemisch stehen: Der <b>schwerere Feststoff</b> (z. B. Sand) sinkt nach unten und setzt sich ab. Danach kann man die Flüssigkeit oben vorsichtig abgießen (<b>Dekantieren</b>).</p>",
        question: {
          q: "Sand in Wasser: Was passiert nach einiger Zeit?",
          options: ["Der Sand setzt sich unten ab (sedimentiert)", "Der Sand steigt nach oben", "Der Sand verschwindet einfach"],
          correct: 0,
          why: "Richtig! Sand ist schwerer als Wasser und sinkt nach unten – das nennt man Sedimentieren.",
          hints: [
            "Überlege: Ist Sand schwerer oder leichter als Wasser?",
            "Schwere Stoffe sinken in einer Flüssigkeit nach unten.",
            "Sand ist schwerer als Wasser und setzt sich am Boden ab."
          ]
        }
      },
      {
        id: "verdampfen",
        title: "Verdampfen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="60" y="55" width="100" height="40" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="3"/><g fill="#fff"><circle cx="90" cy="85" r="4"/><circle cx="110" cy="88" r="4"/><circle cx="130" cy="85" r="4"/></g><g stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"><path d="M85 45 q6 -10 0 -20"/><path d="M110 43 q6 -10 0 -20"/><path d="M135 45 q6 -10 0 -20"/></g><text x="110" y="108" font-size="11" text-anchor="middle" fill="#17324d">Wasser verdampft – Salz bleibt zurück</text></g></svg>',
        card: "<h3>Verdampfen: Wasser weg, Salz bleibt</h3><p>Beim <b>Verdampfen</b> erhitzt man ein Gemisch, bis die <b>Flüssigkeit verdampft</b>. Der <b>gelöste Feststoff</b> (z. B. Salz) bleibt als Rückstand zurück.</p><p>So gewinnt man zum Beispiel Salz aus Salzwasser.</p>",
        question: {
          q: "Wie bekommst du das Salz aus Salzwasser zurück?",
          options: ["Das Wasser verdampfen lassen – das Salz bleibt übrig", "Durch ein Sieb schütten", "Mit dem Magneten herausziehen"],
          correct: 0,
          why: "Richtig! Wenn das Wasser verdampft, bleibt das gelöste Salz als fester Rückstand zurück.",
          hints: [
            "Überlege: Was passiert mit Wasser beim Erhitzen?",
            "Salz löst sich im Wasser – ein Sieb oder Magnet hilft da nicht.",
            "Wasser verdampft beim Erhitzen, das Salz bleibt als Rückstand."
          ]
        }
      },
      {
        id: "destillieren",
        title: "Destillieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" stroke="#0284c7" stroke-width="3" fill="none"><path d="M60 80 v-30 a20 20 0 0 1 40 0 v30"/><path d="M100 50 h60 q15 0 15 15 v20"/><rect x="160" y="70" width="40" height="30" rx="6"/><path d="M70 80 h20" stroke="#f59e0b" stroke-width="5"/></g><g fill="#38bdf8"><circle cx="175" cy="85" r="4"/><circle cx="188" cy="88" r="3"/></g><text x="110" y="108" font-size="11" text-anchor="middle" fill="#17324d">Flüssigkeit verdampft, kondensiert im Kühler</text></svg>',
        card: "<h3>Destillieren trennt Flüssigkeiten</h3><p>Bei der <b>Destillation</b> wird ein Gemisch erhitzt: Die Flüssigkeit mit dem <b>niedrigeren Siedepunkt</b> verdampft zuerst, wird im Kühler wieder <b>kondensiert</b> und tropft als reine Flüssigkeit in ein Gefäß.</p><p>Beispiel: Alkohol (Siedepunkt 78 °C) wird von Wasser (100 °C) getrennt.</p>",
        question: {
          q: "Wofür nutzt man die Destillation?",
          options: ["Um Flüssigkeiten mit verschiedenen Siedepunkten zu trennen", "Um Eisen aus Sand zu holen", "Um Wasser zu trinken"],
          correct: 0,
          why: "Richtig! Die Destillation trennt Flüssigkeiten anhand ihrer unterschiedlichen Siedepunkte.",
          hints: [
            "Überlege: Was passiert bei unterschiedlichen Siedepunkten beim Erhitzen?",
            "Eisen holt man mit dem Magneten – das ist keine Destillation.",
            "Die Flüssigkeit mit dem niedrigeren Siedepunkt verdampft zuerst – so trennt man sie."
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- 6 */
  {
    id: "feuer",
    version: "v1.0",
    title: "Feuer & Verbrennung",
    subtitle: "Brenndreieck, Oxidation & Löschen",
    keywords: "feuer verbrennung brenndreieck brennstoff sauerstoff wärme oxidation oxid rost kohlenstoffdioxid wasser kohlenmonoxid löschen brand feuer löschen waldbrand kerze",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6L58 54H6z"/><path d="M32 30c4 6 8 9 8 14a8 8 0 1 1-16 0c0-5 4-8 8-14z"/></svg>',
    sections: [
      {
        id: "brenndreieck",
        title: "Das Brenndreieck",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><path d="M110 15 L195 95 L25 95 Z" fill="#fff7ed" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/><path d="M110 40c-7 10-13 15-13 23a13 13 0 1 0 26 0c0-8-6-13-13-23z" fill="#f59e0b"/><text x="110" y="10" font-size="12" text-anchor="middle" fill="#b45309">Wärme / Zündenergie</text><text x="30" y="108" font-size="12" fill="#b45309">Brennstoff</text><text x="150" y="108" font-size="12" fill="#b45309">Sauerstoff</text></g></svg>',
        card: "<h3>Damit Feuer brennt, braucht es drei Dinge</h3><p><b>Brennstoff</b> (z. B. Holz, Wachs, Gas), <b>Sauerstoff</b> (aus der Luft) und <b>Wärme</b> (Zündenergie). Fehlt eine Seite, gibt es kein Feuer!</p>",
        question: {
          q: "Welche drei Dinge braucht ein Feuer?",
          options: ["Brennstoff, Sauerstoff und Wärme", "Nur Wasser", "Nur Kälte und Wind"],
          correct: 0,
          why: "Richtig! Das Brenndreieck braucht Brennstoff, Sauerstoff und Wärme – fehlt eines, erlischt das Feuer.",
          hints: [
            "Schau dir das Dreieck in der Abbildung an – an den drei Ecken stehen die drei Dinge.",
            "Wasser löscht Feuer, es ist nicht nötig, damit es brennt.",
            "Brennstoff + Sauerstoff + Wärme = Feuer (Brenndreieck)."
          ]
        }
      },
      {
        id: "oxidation",
        title: "Verbrennung = Oxidation",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="50" cy="55" r="16" fill="#94a3b8"/><text x="50" y="60" font-size="12" fill="#fff">Fe</text><text x="90" y="60" font-size="20" fill="#17324d">+</text><circle cx="125" cy="55" r="12" fill="#38bdf8"/><text x="125" y="60" font-size="11" fill="#fff">O₂</text><text x="155" y="60" font-size="20" fill="#17324d">=</text><circle cx="190" cy="55" r="16" fill="#b45309"/><text x="190" y="60" font-size="10" fill="#fff">Rost</text><text x="110" y="95" font-size="11" fill="#17324d">Eisen + Sauerstoff → Eisenoxid (Rost)</text></g></svg>',
        card: "<h3>Oxidation: Reaktion mit Sauerstoff</h3><p>Bei einer <b>Verbrennung</b> reagiert ein Stoff mit <b>Sauerstoff</b> aus der Luft. Dabei entsteht ein <b>Oxid</b>.</p><p>Beispiel: Eisen + Sauerstoff → <b>Eisenoxid</b> (Rost). Auch das Verbrennen von Holz ist eine Oxidation!</p>",
        question: {
          q: "Was ist eine Oxidation?",
          options: ["Eine Reaktion mit Sauerstoff – dabei entsteht ein Oxid", "Das Einfrieren von Wasser", "Das Schmelzen von Eis"],
          correct: 0,
          why: "Richtig! Oxidation ist die Reaktion mit Sauerstoff – es entsteht ein Oxid, z. B. Rost beim Eisen.",
          hints: [
            "Schau dir die Reaktionsgleichung in der Abbildung an: Was ist dazugekommen?",
            "Einfrieren und Schmelzen sind Aggregatzustands-Übergänge, keine Reaktionen mit Sauerstoff.",
            "Oxidation = Reaktion mit Sauerstoff, dabei entsteht ein Oxid."
          ]
        }
      },
      {
        id: "heftig-unauffaellig",
        title: "Heftige & unauffällige Verbrennung",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M60 85c-14-18-5-32 0-46 5 14 14 28 0 46z" fill="#f59e0b"/><path d="M60 85c-6-9-2-16 0-23 2 7 6 14 0 23z" fill="#fde68a"/><text x="60" y="105" font-size="11" fill="#b45309">heftig: Flamme, Licht, Knall</text><rect x="150" y="70" width="34" height="12" rx="3" fill="#94a3b8"/><rect x="150" y="58" width="34" height="12" rx="3" fill="#b45309"/><text x="167" y="50" font-size="11" fill="#b45309">unauffällig: Rosten</text></g></svg>',
        card: "<h3>Zwei Arten von Verbrennung</h3><p><b>Heftige Verbrennung:</b> mit <b>Flamme, Licht und Geräusch</b> – zum Beispiel ein Lagerfeuer oder eine Kerze.</p><p><b>Unauffällige Verbrennung:</b> langsam und ohne Flamme – zum Beispiel das <b>Rosten von Eisen</b> oder die Verbrennung in deinem Körper (Atmung).</p>",
        question: {
          q: "Das Rosten von Eisen ist …",
          options: ["eine unauffällige Verbrennung (Oxidation)", "eine heftige Verbrennung mit Flamme", "gar keine Verbrennung"],
          correct: 0,
          why: "Richtig! Rosten ist eine langsame Verbrennung mit Sauerstoff – eine unauffällige Oxidation ohne Flamme.",
          hints: [
            "Überlege: Siehst du beim Rosten eine Flamme?",
            "Beim Rosten brennt nichts sichtbar – es passiert trotzdem eine Reaktion mit Sauerstoff.",
            "Rosten ist eine unauffällige Verbrennung (Oxidation)."
          ]
        }
      },
      {
        id: "verbrennungsprodukte",
        title: "Was entsteht bei der Verbrennung?",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="20" y="40" width="50" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/><path d="M45 78c-8-11-3-20 0-28 3 8 8 17 0 28z" fill="#f59e0b"/><text x="45" y="103" font-size="10" fill="#b45309">Brennstoff</text><circle cx="125" cy="55" r="18" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/><text x="125" y="60" font-size="11" fill="#334155">CO₂</text><circle cx="170" cy="75" r="13" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/><text x="170" y="79" font-size="9" fill="#075985">H₂O</text><text x="110" y="25" font-size="12" fill="#17324d">Verbrennungsprodukte</text></g></svg>',
        card: "<h3>Verbrennungsprodukte</h3><p>Bei der <b>vollständigen Verbrennung</b> von Stoffen mit Kohlenstoff entstehen <b>Kohlenstoffdioxid (CO₂)</b> und <b>Wasser (H₂O)</b>.</p><p>Bei <b>unvollständiger Verbrennung</b> (zu wenig Sauerstoff) entsteht das giftige Gas <b>Kohlenmonoxid (CO)</b> – deshalb nie in geschlossenen Räumen grillen!</p>",
        question: {
          q: "Welche Stoffe entstehen bei der vollständigen Verbrennung?",
          options: ["Kohlenstoffdioxid (CO₂) und Wasser", "Eis und Schnee", "Gold und Silber"],
          correct: 0,
          why: "Richtig! Bei vollständiger Verbrennung entstehen CO₂ und Wasser – bei unvollständiger zusätzlich giftiges CO.",
          hints: [
            "Schau dir die beiden Kreise in der Abbildung an.",
            "Eis, Schnee, Gold und Silber entstehen nicht beim Verbrennen.",
            "Vollständige Verbrennung liefert Kohlenstoffdioxid (CO₂) und Wasser (H₂O)."
          ]
        }
      },
      {
        id: "loeschen",
        title: "Feuer löschen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M110 20 L180 90 L40 90 Z" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round" stroke-dasharray="8 6"/><path d="M110 45c-7 10-13 15-13 23a13 13 0 1 0 26 0c0-8-6-13-13-23z" fill="#cbd5e1"/><path d="M30 30 l25 25 M55 30 L30 55" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><text x="110" y="107" font-size="11" fill="#dc2626">eine Seite des Dreiecks wegnehmen!</text></g></svg>',
        card: "<h3>Löschen = eine Seite entfernen</h3><p>Um Feuer zu löschen, entfernst du <b>eine Seite des Brenndreiecks</b>: <b>Wasser</b> nimmt die Wärme, eine <b>Löschdecke</b> nimmt den Sauerstoff, Wegräumen nimmt den Brennstoff.</p><p><b>Achtung:</b> Fettbrände niemals mit Wasser löschen – lieber Löschdecke oder Sand!</p>",
        question: {
          q: "Wie löschst du ein Feuer am besten?",
          options: ["Eine Seite des Brenndreiecks entfernen, z. B. den Sauerstoff wegnehmen", "Noch mehr Brennstoff dazugeben", "Einfach zuschauen und warten"],
          correct: 0,
          why: "Richtig! Ohne eine der drei Seiten (Brennstoff, Sauerstoff, Wärme) erlischt das Feuer.",
          hints: [
            "Schau dir das durchgestrichene Dreieck in der Abbildung an.",
            "Mehr Brennstoff macht das Feuer nur größer.",
            "Entziehe dem Feuer eine Seite des Dreiecks – z. B. mit Wasser (Wärme) oder Decke (Sauerstoff)."
          ]
        }
      }
    ]
  }
];
