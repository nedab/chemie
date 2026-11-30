/* ==========================================================================
 * topics.js – Alle Lerninhalte der App "Chemie Sek I" als Datenobjekte.
 *
 * Grundlage: Kerncurriculum Naturwissenschaften (Chemie) für die Oberschule
 * Niedersachsen, Schuljahrgänge 5–10 (cuvo.nibis.de), Doppeljahrgänge
 * 5/6, 7/8, 9/10. Jedes Thema hat ein Feld "grade" ("5–6" | "7–8" | "9–10")
 * – die Startseite gruppiert danach automatisch.
 *
 * So fügst du später ein NEUES Thema hinzu:
 *   1. Ein Objekt in das Array TOPICS kopieren und anpassen:
 *      - id: kurz, nur Kleinbuchstaben/Bindestriche (wird Teil der URL)
 *      - grade: "5–6" | "7–8" | "9–10"
 *      - version: z. B. "v1.0" (steht klein auf der Kachel)
 *      - title, subtitle, keywords (für die Suche), icon (inline SVG)
 *      - sections: Array aus 4–6 Abschnitten
 *   2. Jeder Abschnitt braucht: id, title, svg (inline SVG-String),
 *      card (HTML der Lernkarte), question { q, options[3], correct, why, hints[3] }
 *   3. Fertig – Startseite rendert die Kachel automatisch in der richtigen Klasse.
 * ========================================================================== */

const TOPICS = [
  /* ============================ KLASSE 5–6 ============================ */
  {
    id: "labor-start",
    grade: "5–6",
    version: "v1.0",
    title: "Sicher im Chemieraum",
    subtitle: "Regeln, GHS-Symbole & Unfälle",
    keywords: "sicherheit labor chemieraum regeln schutzbrille haare ghs gefahrensymbole piktogramme raute unfall augendusche glasbruch essen trinken laborordnung notfall",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 5l21 8v15c0 15-9.5 25.5-21 31C20.5 53.5 11 43 11 28V13z"/><path d="M22 32l7 7 14-15"/></svg>',
    sections: [
      {
        id: "regeln",
        title: "Die wichtigsten Regeln",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="10" y="10" width="200" height="90" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="3"/><g stroke="#16a34a" stroke-width="4" stroke-linecap="round" fill="none"><path d="M25 32l6 6 10-12"/><path d="M25 55l6 6 10-12"/><path d="M25 78l6 6 10-12"/></g><g stroke="#17324d" stroke-width="4" stroke-linecap="round"><path d="M55 32h130"/><path d="M55 55h110"/><path d="M55 78h120"/></g></g></svg>',
        card: "<h3>Merke dir diese Regeln</h3><p>Im Chemieraum gilt: <b>nicht rennen</b>, <b>nichts essen und trinken</b>, <b>nur erlaubte Versuche</b> machen und immer die Anweisungen der Lehrkraft befolgen.</p><p>Frage lieber einmal zu viel nach, bevor etwas schiefgeht!</p>",
        question: {
          q: "Was ist im Chemieraum verboten?",
          options: ["Essen und Trinken", "Fragen stellen", "Mit Schutzbrille arbeiten"],
          correct: 0,
          why: "Richtig! Im Chemieraum darfst du nicht essen und nicht trinken – Chemikalien könnten auf das Essen gelangen.",
          hints: [
            "Überlege: Was könnte gefährlich sein, wenn Chemikalien in der Nähe sind?",
            "Fragen stellen und eine Schutzbrille tragen sind erlaubt – sogar erwünscht.",
            "Essen und Trinken sind im Chemieraum verboten."
          ]
        }
      },
      {
        id: "schutzausrustung",
        title: "Schutzausrüstung",
        svg: '<svg viewBox="0 0 220 110"><g fill="none" stroke="#0284c7" stroke-width="5"><circle cx="75" cy="50" r="24"/><circle cx="145" cy="50" r="24"/><path d="M99 50h22M51 50H22M169 50h29"/></g><path d="M75 50 q0 -8 8 -8" stroke="#7dd3fc" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 95 q80 22 160 0" stroke="#b45309" stroke-width="4" fill="none" stroke-linecap="round"/><text x="110" y="107" font-size="10" text-anchor="middle" fill="#b45309">Haare binden · Kittel · feste Schuhe</text></svg>',
        card: "<h3>So schützt du dich</h3><p>Bei <b>jedem Versuch mit Chemikalien</b> trägst du eine <b>Schutzbrille</b>. <b>Lange Haare</b> bindest du zusammen, dazu ein <b>langer Kittel</b> und <b>geschlossene Schuhe</b>.</p>",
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
        id: "ghs",
        title: "GHS-Gefahrensymbole",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><g transform="translate(12,12)"><path d="M34 0L68 34 34 68 0 34z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M34 18v20" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="48" r="4" fill="#dc2626"/></g><g transform="translate(80,12)"><path d="M34 0L68 34 34 68 0 34z" fill="#fff" stroke="#dc2626" stroke-width="5"/><path d="M34 14c-8 12-14 18-14 26a14 14 0 1 0 28 0c0-8-6-14-14-26z" fill="#dc2626"/></g><g transform="translate(148,12)"><path d="M34 0L68 34 34 68 0 34z" fill="#fff" stroke="#dc2626" stroke-width="5"/><g fill="#111"><circle cx="34" cy="26" r="12"/><path d="M26 36h16v8a8 6 0 0 1-16 0z"/><circle cx="29" cy="24" r="3" fill="#fff"/><circle cx="39" cy="24" r="3" fill="#fff"/></g></g><text x="110" y="105" font-size="11" text-anchor="middle" fill="#17324d">rote Raute = Achtung, Gefahr!</text></g></svg>',
        card: "<h3>Warnschilder auf Chemikalien</h3><p>Gefährliche Stoffe tragen ein <b>GHS-Piktogramm</b>: eine <b>rote Raute</b> mit weißem Hintergrund und schwarzem Symbol.</p><p><b>Flamme</b> = entzündlich · <b>Totenkopf</b> = giftig · <b>Ätzend</b> = Haut/Augen werden angegriffen · <b>Ausrufezeichen</b> = reizend · <b>toter Fisch</b> = umweltgefährlich.</p>",
        question: {
          q: "Woran erkennst du ein GHS-Gefahrensymbol?",
          options: ["An der roten Raute mit weißem Hintergrund", "An einem blauen Kreis", "An einem grünen Quadrat"],
          correct: 0,
          why: "Richtig! GHS-Symbole sind rote Rauten mit weißem Hintergrund – immer lesen, bevor du eine Flasche öffnest!",
          hints: [
            "Schau dir die Abbildung an: Welche Form und Farbe haben die Schilder?",
            "Blau und Grün sind keine Warnfarben bei GHS.",
            "GHS-Symbole sind immer rote Rauten mit weißem Hintergrund."
          ]
        }
      },
      {
        id: "unfall",
        title: "Unfälle: Glasbruch & Spritzer",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><circle cx="55" cy="50" r="24" fill="none" stroke="#0284c7" stroke-width="4"/><circle cx="55" cy="50" r="8" fill="#0284c7"/><g stroke="#38bdf8" stroke-width="4" stroke-linecap="round"><path d="M105 20 q10 15 0 30 q-10 15 0 30"/><path d="M130 20 q10 15 0 30 q-10 15 0 30"/><path d="M155 20 q10 15 0 30 q-10 15 0 30"/></g><g stroke="#dc2626" stroke-width="4" stroke-linecap="round"><path d="M180 75 l10 -14 M190 89 l16 -6"/></g><circle cx="192" cy="55" r="12" fill="none" stroke="#dc2626" stroke-width="3"/><text x="110" y="107" font-size="10" text-anchor="middle" fill="#075985">Augendusche: sofort viel Wasser spülen!</text></g></svg>',
        card: "<h3>Wenn etwas schiefgeht</h3><p><b>Glasbruch:</b> Scherben nie mit bloßen Händen anfassen – sofort die Lehrkraft rufen!</p><p><b>Spritzer im Auge oder auf der Haut:</b> sofort mit <b>viel Wasser</b> spülen (Augendusche) und die Lehrkraft rufen. <b>Nicht reiben!</b></p>",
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
  {
    id: "stoffe",
    grade: "5–6",
    version: "v1.0",
    title: "Stoffe & ihre Eigenschaften",
    subtitle: "Erkennen, messen, beschreiben",
    keywords: "stoffe eigenschaften körper erkennen farbe glanz geruch löslichkeit brennbarkeit magnetismus wärmeleitfähigkeit dichte schmelzpunkt siedepunkt volumen masse aggregatzustand",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 6h14M28 6v16L13 47a7 7 0 0 0 6 10h26a7 7 0 0 0 6-10L36 22V6"/><circle cx="26" cy="46" r="3" fill="currentColor" stroke="none"/><circle cx="37" cy="50" r="2.5" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "stoff-koerper",
        title: "Stoff oder Körper?",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="20" y="30" width="70" height="60" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><text x="55" y="65" font-size="12" fill="#075985">Glas</text><text x="55" y="108" font-size="11" fill="#17324d">der Stoff</text><path d="M140 30 h40 v50 a10 10 0 0 1 -10 10 h-20 a10 10 0 0 1 -10 -10z" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><text x="160" y="60" font-size="12" fill="#92400e">Becher</text><text x="160" y="107" font-size="10" fill="#17324d">der Körper (Glas)</text></g></svg>',
        card: "<h3>Fachsprache in der Chemie</h3><p>Ein <b>Stoff</b> ist das Material – zum Beispiel <b>Glas, Wasser oder Eisen</b>. Ein <b>Körper</b> ist ein Gegenstand aus einem Stoff – zum Beispiel ein <b>Becher aus Glas</b>.</p><p>Merke: Der Becher (Körper) besteht aus Glas (Stoff).</p>",
        question: {
          q: "Was ist ein Stoff in der Chemie?",
          options: ["Das Material, z. B. Glas oder Wasser", "Jeder Gegenstand im Raum", "Nur feste Dinge"],
          correct: 0,
          why: "Richtig! Ein Stoff ist das Material (z. B. Glas, Wasser, Eisen) – ein Körper ist ein Gegenstand daraus.",
          hints: [
            "Schau dir die Abbildung an: links steht das Material, rechts der Gegenstand.",
            "Ein Becher ist ein Körper – woraus besteht er?",
            "Der Stoff ist das Material selbst, zum Beispiel Glas oder Wasser."
          ]
        }
      },
      {
        id: "eigenschaften",
        title: "Stoffe erkennen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="15" y="25" width="42" height="60" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="2"/><text x="36" y="18" font-size="11" fill="#17324d">gelb</text><rect x="65" y="40" width="42" height="45" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="86" y="33" font-size="11" fill="#17324d">löslich</text><rect x="115" y="25" width="42" height="60" rx="8" fill="#fee2e2" stroke="#f87171" stroke-width="2"/><text x="136" y="18" font-size="11" fill="#17324d">brennbar</text><rect x="165" y="45" width="42" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><text x="186" y="38" font-size="11" fill="#17324d">magnetisch?</text></g></svg>',
        card: "<h3>Jeder Stoff hat typische Eigenschaften</h3><p>Du erkennst Stoffe an <b>Farbe, Geruch, Glanz</b> und daran, ob sie <b>brennbar, löslich, magnetisch</b> oder <b>wärmeleitfähig</b> sind. Messbar sind zum Beispiel <b>Schmelztemperatur, Siedetemperatur, Dichte</b> und <b>Löslichkeit</b>.</p>",
        question: {
          q: "Welche dieser Angaben ist eine messbare Stoffeigenschaft?",
          options: ["Die Siedetemperatur von Wasser (100 °C)", "Die Farbe des Tisches", "Die Größe des Raums"],
          correct: 0,
          why: "Richtig! Siedetemperatur, Schmelztemperatur, Dichte und Löslichkeit kann man messen – das sind Stoffeigenschaften.",
          hints: [
            "Tischfarbe und Raumgröße beschreiben etwas anderes, nicht den Stoff.",
            "Eine messbare Eigenschaft hat eine Zahl mit Einheit – zum Beispiel Grad Celsius.",
            "Die Siedetemperatur von Wasser (100 °C) ist messbar – eine Stoffeigenschaft."
          ]
        }
      },
      {
        id: "aggregatzustaende",
        title: "Fest, flüssig, gasförmig",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" font-size="11" text-anchor="middle" fill="#17324d"><rect x="5" y="25" width="65" height="75" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><g fill="#38bdf8"><circle cx="22" cy="45" r="6"/><circle cx="38" cy="45" r="6"/><circle cx="54" cy="45" r="6"/><circle cx="22" cy="62" r="6"/><circle cx="38" cy="62" r="6"/><circle cx="54" cy="62" r="6"/><circle cx="22" cy="79" r="6"/><circle cx="38" cy="79" r="6"/><circle cx="54" cy="79" r="6"/></g><text x="37" y="16">fest</text><rect x="78" y="45" width="65" height="55" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/><g fill="#3b82f6"><circle cx="95" cy="80" r="6"/><circle cx="112" cy="88" r="6"/><circle cx="128" cy="78" r="6"/><circle cx="100" cy="68" r="6"/><circle cx="122" cy="66" r="6"/></g><text x="110" y="36">flüssig</text><rect x="151" y="10" width="65" height="90" rx="8" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/><g fill="#f87171"><circle cx="168" cy="28" r="5"/><circle cx="196" cy="42" r="5"/><circle cx="172" cy="62" r="5"/><circle cx="200" cy="80" r="5"/><circle cx="185" cy="50" r="5"/></g><text x="183" y="106" font-size="10">gasförmig</text></g></svg>',
        card: "<h3>Die drei Aggregatzustände</h3><p>Stoffe können <b>fest</b> (Eis), <b>flüssig</b> (Wasser) oder <b>gasförmig</b> (Wasserdampf) sein. Welcher Zustand vorliegt, hängt von der <b>Temperatur</b> ab – Wasser wechselt bei 0 °C und 100 °C den Zustand.</p>",
        question: {
          q: "Wovon hängt es ab, ob ein Stoff fest, flüssig oder gasförmig ist?",
          options: ["Von der Temperatur", "Von der Farbe des Gefäßes", "Vom Gewicht der Waage"],
          correct: 0,
          why: "Richtig! Der Aggregatzustand hängt von der Temperatur ab – Wasser wird bei 0 °C fest und bei 100 °C gasförmig.",
          hints: [
            "Überlege: Was passiert mit Eis in der Sonne?",
            "Die Farbe des Gefäßes ändert nichts am Stoff.",
            "Temperatur bestimmt den Zustand: kalt = fest, warm = flüssig, heiß = gasförmig."
          ]
        }
      },
      {
        id: "dichte",
        title: "Dichte: Schwimmen & Sinken",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="60" y="15" width="100" height="80" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/><rect x="60" y="60" width="100" height="35" rx="8" fill="#7dd3fc"/><circle cx="110" cy="40" r="10" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><text x="110" y="43" font-size="9" text-anchor="middle" fill="#92400e">Öl</text><text x="110" y="106" font-size="11" text-anchor="middle" fill="#17324d">Öl (leichter) schwimmt auf Wasser</text></g></svg>',
        card: "<h3>Dichte = Masse durch Volumen</h3><p>Die <b>Dichte</b> sagt, wie schwer ein Stoff bei gleicher Größe ist: <b>Dichte = Masse ÷ Volumen</b> (z. B. g/cm³).</p><p>Ein Stoff mit <b>kleinerer Dichte</b> schwimmt auf einem Stoff mit <b>größerer Dichte</b> – deshalb schwimmt Öl auf Wasser.</p>",
        question: {
          q: "Warum schwimmt Öl auf Wasser?",
          options: ["Öl hat eine kleinere Dichte als Wasser", "Öl ist schwerer als Wasser", "Öl ist magnetisch"],
          correct: 0,
          why: "Richtig! Öl hat eine kleinere Dichte als Wasser – deshalb liegt es oben und schwimmt.",
          hints: [
            "Schau dir die Abbildung an: Was liegt oben, was unten?",
            "Schwere Stoffe sinken, leichte schwimmen oben.",
            "Öl ist leichter (kleinere Dichte) als Wasser und schwimmt deshalb oben."
          ]
        }
      }
    ]
  },
  {
    id: "trennen",
    grade: "5–6",
    version: "v1.0",
    title: "Gemische trennen",
    subtitle: "Vom Gemenge zum Reinstoff",
    keywords: "trennen gemisch reinstoff homogen heterogen lösung rauch nebel suspension emulsion gemenge sieben filtrieren sedimentieren dekantieren verdampfen destillieren chromatographie magnet salz sand salzwasser kläranlage mülltrennung",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10h48L38 32v18l-12 8V32z"/></svg>',
    sections: [
      {
        id: "gemisch-arten",
        title: "Reinstoff oder Gemisch?",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="10" y="20" width="90" height="75" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><g fill="#0284c7"><circle cx="35" cy="45" r="6"/><circle cx="60" cy="45" r="6"/><circle cx="80" cy="45" r="6"/><circle cx="35" cy="70" r="6"/><circle cx="60" cy="70" r="6"/><circle cx="80" cy="70" r="6"/></g><text x="55" y="107" font-size="10" text-anchor="middle" fill="#17324d">Reinstoff (eine Sorte)</text><rect x="120" y="20" width="90" height="75" rx="10" fill="#fef9c3" stroke="#eab308" stroke-width="2"/><circle cx="140" cy="45" r="6" fill="#f59e0b"/><circle cx="165" cy="45" r="6" fill="#0284c7"/><circle cx="190" cy="45" r="6" fill="#16a34a"/><circle cx="140" cy="70" r="6" fill="#dc2626"/><circle cx="165" cy="70" r="6" fill="#0284c7"/><circle cx="190" cy="70" r="6" fill="#a855f7"/><text x="165" y="107" font-size="10" text-anchor="middle" fill="#17324d">Gemisch (viele)</text></g></svg>',
        card: "<h3>Zwei Arten von Stoffen</h3><p>Ein <b>Reinstoff</b> besteht aus nur einer Sorte Teilchen (z. B. reines Wasser, reines Salz). Ein <b>Gemisch</b> enthält mehrere Stoffe.</p><p>Gemische sind <b>homogen</b> (einheitlich, z. B. Salzwasser = Lösung) oder <b>heterogen</b> (man sieht die Bestandteile, z. B. Sand in Wasser = Suspension, Öl in Wasser = Emulsion).</p>",
        question: {
          q: "Was ist ein homogenes Gemisch?",
          options: ["Ein Gemisch, bei dem man die Bestandteile nicht mehr sieht (z. B. Salzwasser)", "Ein Gemisch aus Sand und Wasser", "Ein reiner Stoff"],
          correct: 0,
          why: "Richtig! Homogen = einheitlich – bei Salzwasser sieht man das Salz nicht mehr. Heterogen (Sand in Wasser) sieht man die Teile.",
          hints: [
            "Schau dir die beiden Kästchen an: wo sieht man nur eine Sorte Kugeln?",
            "Sand in Wasser sieht man – das ist heterogen.",
            "Salzwasser ist einheitlich, man sieht das Salz nicht – das ist homogen."
          ]
        }
      },
      {
        id: "sieben-magnet",
        title: "Sieben, Magnet & Absetzen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="15" y="15" width="80" height="12" rx="4" fill="#a16207"/><g stroke="#a16207" stroke-width="3"><path d="M20 27v40M40 27v40M60 27v40M80 27v40"/></g><rect x="15" y="67" width="80" height="8" rx="4" fill="#a16207"/><circle cx="30" cy="85" r="5" fill="#94a3b8"/><circle cx="50" cy="90" r="5" fill="#94a3b8"/><text x="55" y="108" font-size="11" text-anchor="middle" fill="#17324d">Sieben (Korngröße)</text><path d="M150 30 a18 18 0 0 1 0 36 v-36z" fill="#dc2626"/><path d="M150 30 a18 18 0 0 0 0 36z" fill="#fff" stroke="#dc2626" stroke-width="3"/><g fill="#334155"><circle cx="185" cy="80" r="5"/><circle cx="200" cy="88" r="5"/></g><text x="175" y="108" font-size="11" text-anchor="middle" fill="#17324d">Magnet (Eisen)</text></g></svg>',
        card: "<h3>Drei einfache Trennverfahren</h3><p><b>Sieben:</b> trennt nach <b>Korngröße</b> – Grobes bleibt im Sieb. <b>Magnetscheidung:</b> Ein <b>Magnet</b> zieht Eisen aus Sand. <b>Sedimentieren:</b> Schweres (Sand) sinkt in Wasser nach unten und setzt sich ab.</p>",
        question: {
          q: "Womit trennst du Eisenspäne aus Sand?",
          options: ["Mit einem Magneten", "Mit einem Sieb", "Indem du Wasser dazugießt"],
          correct: 0,
          why: "Richtig! Nur der Magnet haftet an Eisen – das nennt man Magnetscheidung.",
          hints: [
            "Überlege: Welche der drei Methoden wirkt auf Eisen?",
            "Ein Sieb trennt nach Größe – Eisen und Sand können gleich groß sein.",
            "Der Magnet zieht das Eisen aus dem Sand."
          ]
        }
      },
      {
        id: "filtrieren",
        title: "Filtrieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><path d="M60 20h100L120 55v30l-20 12V55z" fill="#fff" stroke="#0284c7" stroke-width="3"/><g fill="#a16207"><circle cx="85" cy="35" r="3"/><circle cx="110" cy="30" r="3"/><circle cx="135" cy="35" r="3"/></g><g fill="#7dd3fc"><circle cx="105" cy="80" r="3"/><circle cx="115" cy="90" r="3"/></g><text x="110" y="107" font-size="10" text-anchor="middle" fill="#17324d">Feststoff bleibt – Flüssigkeit läuft durch</text></g></svg>',
        card: "<h3>Filtrieren trennt Fest von Flüssig</h3><p>Beim <b>Filtrieren</b> läuft ein heterogenes Gemisch durch <b>Filterpapier</b>: Der <b>unlösliche Feststoff</b> (z. B. Sand, Kaffeepulver) bleibt hängen, die <b>Flüssigkeit</b> (das Filtrat) läuft durch.</p>",
        question: {
          q: "Beim Filtrieren bleibt welcher Bestandteil im Filterpapier hängen?",
          options: ["Der unlösliche Feststoff, z. B. Sand", "Das Wasser", "Gar nichts"],
          correct: 0,
          why: "Richtig! Der unlösliche Feststoff bleibt im Filterpapier, die Flüssigkeit läuft als Filtrat durch.",
          hints: [
            "Schau dir die Abbildung an: Was sammelt sich oben im Trichter?",
            "Wasser ist flüssig und passt durch die feinen Poren des Papiers.",
            "Sand ist fest und unlöslich – er bleibt im Filter hängen."
          ]
        }
      },
      {
        id: "verdampfen-destillieren",
        title: "Verdampfen & Destillieren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="30" y="55" width="70" height="40" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="3"/><g fill="#fff"><circle cx="50" cy="85" r="4"/><circle cx="65" cy="88" r="4"/><circle cx="82" cy="85" r="4"/></g><g stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"><path d="M50 45 q6 -10 0 -20"/><path d="M70 43 q6 -10 0 -20"/></g><text x="65" y="108" font-size="10" text-anchor="middle" fill="#17324d">Salz bleibt zurück</text><g stroke="#0284c7" stroke-width="3" fill="none"><path d="M140 85 v-25 a18 18 0 0 1 36 0 v25"/><path d="M176 65 h20"/></g><rect x="188" y="60" width="22" height="35" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><text x="165" y="107" font-size="10" text-anchor="middle" fill="#17324d">Destillation</text></g></svg>',
        card: "<h3>Zwei Verfahren fürs Flüssige</h3><p><b>Verdampfen:</b> Wasser verdampft beim Erhitzen – gelöstes <b>Salz bleibt zurück</b> (Salzgewinnung aus Meerwasser).</p><p><b>Destillieren:</b> Flüssigkeiten mit <b>verschiedenen Siedepunkten</b> werden getrennt – der Stoff mit dem niedrigeren Siedepunkt verdampft zuerst und kondensiert im Kühler.</p>",
        question: {
          q: "Wie bekommst du das Salz aus Salzwasser zurück?",
          options: ["Das Wasser verdampfen lassen – das Salz bleibt übrig", "Durch ein Sieb schütten", "Mit dem Magneten herausziehen"],
          correct: 0,
          why: "Richtig! Beim Verdampfen geht das Wasser als Dampf weg, das Salz bleibt als fester Rückstand.",
          hints: [
            "Überlege: Was passiert mit Wasser beim Erhitzen?",
            "Salz löst sich im Wasser – Sieb und Magnet helfen da nicht.",
            "Wasser verdampft, das gelöste Salz bleibt zurück."
          ]
        }
      }
    ]
  },

  /* ============================ KLASSE 7–8 ============================ */
  {
    id: "brenner",
    grade: "7–8",
    version: "v1.0",
    title: "Der Gasbrenner",
    subtitle: "Aufbau, Flamme & sicheres Anzünden",
    keywords: "gasbrenner brenner bunsenbrenner gas hahn luft luftregelung manschette zünden zündholz streichholz feuzeug flamme blau gelb rauchend anzünden brennerführerschein ausschalten sicherheit",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 4c7 11 15 17 15 29a15 15 0 1 1-30 0C17 21 25 15 32 4z"/><path d="M32 30c3 5 6 8 6 13a6 6 0 1 1-12 0c0-5 3-8 6-13z"/></svg>',
    sections: [
      {
        id: "aufbau",
        title: "Aufbau des Gasbrenners",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="95" y="45" width="30" height="55" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="3"/><rect x="88" y="28" width="44" height="18" rx="6" fill="#64748b" stroke="#475569" stroke-width="3"/><circle cx="110" cy="98" r="9" fill="#475569"/><path d="M125 98 h30" stroke="#475569" stroke-width="5" stroke-linecap="round"/><text x="160" y="102" font-size="11" fill="#17324d">Gashahn</text><text x="140" y="26" font-size="11" fill="#17324d">Luftregelung</text><path d="M70 28 h-25" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><text x="8" y="24" font-size="11" fill="#b45309">Gas</text></g></svg>',
        card: "<h3>Die zwei wichtigen Regler</h3><p>Unten sitzt der <b>Gashahn</b> – damit drehst du das Gas auf und zu. Oben am Rohr ist die <b>Luftregelung</b> (drehbare Manschette) – damit kommt mehr oder weniger <b>Luft</b> in die Flamme.</p>",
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
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M60 90c-12-16-4-28 0-40 4 12 12 24 0 40z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/><text x="65" y="105" font-size="10" fill="#b45309">gelb: wenig Luft, rußt</text><path d="M150 90c-14-18-5-32 0-46 5 14 14 28 0 46z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/><path d="M150 90c-6-9-2-16 0-23 2 7 6 14 0 23z" fill="#93c5fd"/><text x="150" y="105" font-size="10" fill="#1d4ed8">blau: viel Luft, heiß!</text></g></svg>',
        card: "<h3>Zwei Flammenarten</h3><p><b>Gelbe Flamme</b> (Luft zu): wenig Luft, rußt, weniger heiß, gut sichtbar.</p><p><b>Blaue Flamme</b> (Luft auf): viel Luft, <b>sehr heiß</b>, leise, fast unsichtbar – besonders aufpassen!</p>",
        question: {
          q: "Welche Flamme ist heißer?",
          options: ["Die blaue Flamme (viel Luft)", "Die gelbe Flamme (wenig Luft)", "Beide sind gleich heiß"],
          correct: 0,
          why: "Richtig! Die blaue Flamme bekommt viel Luft und ist deshalb viel heißer als die gelbe.",
          hints: [
            "Vergleiche die beiden Flammen in der Abbildung.",
            "Die gelbe Flamme bekommt wenig Luft und rußt.",
            "Viel Luft = blaue Flamme = sehr heiß."
          ]
        }
      },
      {
        id: "anjuenden",
        title: "Richtig anzünden & ausschalten",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><g stroke="#94a3b8" stroke-width="8" stroke-linecap="round"><path d="M70 90 v-40"/></g><rect x="62" y="46" width="16" height="8" rx="3" fill="#64748b"/><path d="M70 40c-5-8 2-14 0-20 4 6 8 10 0 20z" fill="#f59e0b"/><rect x="120" y="70" width="34" height="10" rx="3" fill="#a16207" transform="rotate(-30 120 70)"/><path d="M148 48 l6 -8 4 10z" fill="#fbbf24"/><text x="8" y="20" font-size="11" text-anchor="start" fill="#17324d">1. Gas auf</text><text x="120" y="35" font-size="10" fill="#17324d">2. Zündholz dran</text><text x="8" y="106" font-size="10" text-anchor="start" fill="#17324d">3. Luft → blaue Flamme</text><text x="212" y="106" font-size="10" text-anchor="end" fill="#dc2626">Aus: Gas zudrehen!</text></g></svg>',
        card: "<h3>Die richtige Reihenfolge</h3><p><b>Anzünden:</b> 1. Gas am Hahn aufdrehen → 2. Zündholz an die obere Öffnung halten → 3. Luftregelung auf <b>blaue Flamme</b> einstellen.</p><p><b>Ausschalten:</b> Gas am Hahn <b>zudrehen</b> und kontrollieren, dass die Flamme aus ist. Nie Wasser drauf, nie umwerfen!</p>",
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
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="110" cy="55" r="40" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/><path d="M110 30c-8 12-14 18-14 27a14 14 0 1 0 28 0c0-9-6-15-14-27z" fill="#f59e0b"/><path d="M75 90 q35 16 70 0" stroke="#dc2626" stroke-width="4" fill="none" stroke-dasharray="6 6"/><text x="110" y="107" font-size="10" fill="#dc2626">Nie allein brennen lassen!</text></g></svg>',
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
      }
    ]
  },
  {
    id: "teilchen",
    grade: "7–8",
    version: "v1.0",
    title: "Teilchenmodell & Zustände",
    subtitle: "Warum Stoffe so sind, wie sie sind",
    keywords: "teilchenmodell teilchen aggregatzustände fest flüssig gasförmig gitter bewegung wärme schmelzen erstarren verdampfen kondensieren schmelztemperatur siedetemperatur wasser eis dampf diffusion",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4"><circle cx="20" cy="20" r="7" fill="currentColor" stroke="none"/><circle cx="44" cy="18" r="7" fill="currentColor" stroke="none"/><circle cx="32" cy="42" r="7" fill="currentColor" stroke="none"/><path d="M27 24l-4 10M40 25l-5 10M25 25l5 12"/></svg>',
    sections: [
      {
        id: "teilchenmodell",
        title: "Das Teilchenmodell",
        svg: '<svg viewBox="0 0 220 110"><rect x="5" y="5" width="210" height="100" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/><g fill="#0284c7"><circle cx="45" cy="35" r="9"/><circle cx="90" cy="70" r="9"/><circle cx="140" cy="40" r="9"/><circle cx="180" cy="75" r="9"/><circle cx="65" cy="85" r="9"/><circle cx="160" cy="85" r="7"/></g><g stroke="#0284c7" stroke-width="3" stroke-linecap="round" opacity=".55"><path d="M45 35 l14 -8"/><path d="M90 70 l-16 10"/><path d="M140 40 l18 12"/></g></svg>',
        card: "<h3>Alles besteht aus kleinsten Teilchen</h3><p>Jeder Stoff besteht aus <b>winzigen Teilchen</b>, die sich die ganze Zeit bewegen. Zwischen den Teilchen ist <b>leer</b>.</p><p>Je <b>wärmer</b> es ist, desto <b>schneller</b> bewegen sich die Teilchen – Wärme ist also Teilchenbewegung!</p>",
        question: {
          q: "Woraus bestehen alle Stoffe?",
          options: ["Aus kleinsten Teilchen, die sich ständig bewegen", "Aus reiner Luft", "Aus hartem Stein"],
          correct: 0,
          why: "Genau! Das Teilchenmodell sagt: Jeder Stoff besteht aus winzigen Teilchen, die sich ständig bewegen.",
          hints: [
            "Schau dir die Abbildung an: alles ist aus kleinen Kugeln aufgebaut.",
            "Die Kugeln bewegen sich – sie liegen nicht still.",
            "Alle Stoffe bestehen aus kleinsten Teilchen, die sich ständig bewegen."
          ]
        }
      },
      {
        id: "drei-zustaende",
        title: "Fest, flüssig, gasförmig",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" font-size="11" text-anchor="middle" fill="#17324d"><rect x="5" y="25" width="65" height="75" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><g fill="#38bdf8"><circle cx="22" cy="45" r="6"/><circle cx="38" cy="45" r="6"/><circle cx="54" cy="45" r="6"/><circle cx="22" cy="62" r="6"/><circle cx="38" cy="62" r="6"/><circle cx="54" cy="62" r="6"/><circle cx="22" cy="79" r="6"/><circle cx="38" cy="79" r="6"/><circle cx="54" cy="79" r="6"/></g><text x="37" y="16">fest: Gitter</text><rect x="78" y="45" width="65" height="55" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/><g fill="#3b82f6"><circle cx="95" cy="80" r="6"/><circle cx="112" cy="88" r="6"/><circle cx="128" cy="78" r="6"/><circle cx="100" cy="68" r="6"/><circle cx="122" cy="66" r="6"/></g><text x="110" y="36">flüssig: am Boden</text><rect x="151" y="10" width="65" height="90" rx="8" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/><g fill="#f87171"><circle cx="168" cy="28" r="5"/><circle cx="196" cy="42" r="5"/><circle cx="172" cy="62" r="5"/><circle cx="200" cy="80" r="5"/><circle cx="185" cy="50" r="5"/></g><text x="180" y="106" font-size="9">gasförmig</text></g></svg>',
        card: "<h3>Unterschiedlich angeordnet</h3><p><b>Fest:</b> Teilchen sitzen eng in einem <b>Gitter</b> und schwingen nur an ihrem Platz (Eis).</p><p><b>Flüssig:</b> Teilchen liegen eng beieinander, können sich aber <b>verschieben</b> (Wasser).</p><p><b>Gasförmig:</b> Teilchen sind weit auseinander und fliegen schnell durch den Raum (Dampf).</p>",
        question: {
          q: "Im festen Zustand sitzen die Teilchen …",
          options: ["eng in einem Gitter und schwingen an ihrem Platz", "weit auseinander und fliegen frei", "eng beieinander am Boden"],
          correct: 0,
          why: "Richtig! Im festen Zustand bilden die Teilchen ein regelmäßiges Gitter und schwingen nur ein bisschen.",
          hints: [
            "Schau dir das linke Kästchen in der Abbildung an.",
            "Weit auseinander fliegen die Teilchen erst im gasförmigen Zustand.",
            "Fest = festes Gitter, die Teilchen schwingen nur an ihrem Platz."
          ]
        }
      },
      {
        id: "schmelzen-erstarren",
        title: "Schmelzen & Erstarren",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><text x="55" y="100" font-size="12" fill="#17324d">🧊 fest</text><text x="165" y="100" font-size="12" fill="#17324d">💧 flüssig</text><path d="M85 55 h50" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/><path d="M128 48 l10 7 -10 7" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="110" y="35" font-size="12" fill="#b45309">erwärmen →</text><g fill="#38bdf8"><path d="M45 25 l6 12 12 2 -9 9 2 13 -11 -6 -11 6 2 -13 -9 -9 12 -2z"/></g><g fill="#3b82f6"><circle cx="155" cy="55" r="8"/><circle cx="175" cy="70" r="6"/></g></g></svg>',
        card: "<h3>Übergang fest ↔ flüssig</h3><p>Beim <b>Schmelzen</b> (fest → flüssig) lösen sich die Teilchen aus dem Gitter – bei Wasser bei <b>0 °C</b>. Beim <b>Erstarren</b> (flüssig → fest) ordnen sie sich wieder ins Gitter – auch bei 0 °C.</p>",
        question: {
          q: "Wie nennt man den Übergang von flüssig zu fest?",
          options: ["Erstarren", "Schmelzen", "Verdampfen"],
          correct: 0,
          why: "Richtig! Flüssig → fest heißt <b>Erstarren</b> (z. B. Wasser wird bei 0 °C zu Eis).",
          hints: [
            "Es geht um den Weg zurück: die Flüssigkeit wird fest.",
            "Fest → flüssig heißt Schmelzen. Wie heißt der umgekehrte Weg?",
            "Flüssig → fest nennt man Erstarren."
          ]
        }
      },
      {
        id: "verdampfen-kondensieren",
        title: "Verdampfen, Kondensieren & Diffusion",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="30" y="60" width="160" height="40" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="3"/><g fill="#3b82f6"><circle cx="60" cy="85" r="6"/><circle cx="110" cy="90" r="6"/><circle cx="160" cy="82" r="6"/></g><g stroke="#94a3b8" stroke-width="3" fill="none" stroke-linecap="round"><path d="M70 50 q5 -10 0 -20"/><path d="M110 48 q5 -10 0 -20"/><path d="M150 50 q5 -10 0 -20"/></g><text x="110" y="18" font-size="12" fill="#64748b">Wasserdampf 💨 (gasförmig)</text></g></svg>',
        card: "<h3>Übergang flüssig ↔ gasförmig</h3><p><b>Verdampfen</b>: flüssig → gasförmig (Wasser bei <b>100 °C</b>). <b>Kondensieren</b>: gasförmig → flüssig (Dampf an der kalten Scheibe wird zu Tropfen).</p><p><b>Diffusion:</b> Teilchen verteilen sich von selbst im ganzen Raum – zum Beispiel Geruch, der sich ausbreitet.</p>",
        question: {
          q: "Wasserdampf an einer kalten Scheibe wird zu Tropfen. Wie heißt dieser Vorgang?",
          options: ["Kondensieren", "Verdampfen", "Schmelzen"],
          correct: 0,
          why: "Genau! Gasförmig → flüssig heißt <b>Kondensieren</b>.",
          hints: [
            "Der Dampf (Gas) wird wieder zu Wasser (Flüssigkeit).",
            "Verdampfen ist der Weg flüssig → gasförmig – gesucht ist der umgekehrte.",
            "Gasförmig → flüssig nennt man Kondensieren."
          ]
        }
      }
    ]
  },
  {
    id: "reaktion",
    grade: "7–8",
    version: "v1.0",
    title: "Chemische Reaktion & Feuer",
    subtitle: "Neue Stoffe, Energie & das Brenndreieck",
    keywords: "chemische reaktion verbrennung feuer brenndreieck brennstoff sauerstoff wärme oxidation rost exotherm endotherm energie edukte produkte erhaltung der masse kohlenstoffdioxid wasser kohlenmonoxid löschen aktiverungsenergie katalysator element verbindung metall nichtmetall",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6L58 54H6z"/><path d="M32 30c4 6 8 9 8 14a8 8 0 1 1-16 0c0-5 4-8 8-14z"/></svg>',
    sections: [
      {
        id: "kennzeichen",
        title: "Kennzeichen einer Reaktion",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="15" y="35" width="60" height="45" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><text x="45" y="62" font-size="11" fill="#075985">Edukt</text><text x="90" y="62" font-size="20" fill="#17324d">→</text><rect x="110" y="35" width="60" height="45" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="140" y="62" font-size="11" fill="#15803d">Produkt</text><text x="140" y="20" font-size="11" fill="#b45309">neuer Stoff!</text><text x="110" y="103" font-size="11" fill="#17324d">Ausgangsstoff weg, neuer Stoff da</text></g></svg>',
        card: "<h3>Was ist eine chemische Reaktion?</h3><p>Bei einer chemischen Reaktion entstehen aus <b>Ausgangsstoffen (Edukte)</b> <b>neue Stoffe (Produkte)</b> mit anderen Eigenschaften. Die Edukte sind danach nicht mehr da.</p><p>Typische Kennzeichen: <b>Stoffumsatz</b>, <b>Energieumsatz</b> (Wärme/Licht), manchmal <b>Farbwechsel, Gasentwicklung oder Niederschlag</b>.</p>",
        question: {
          q: "Was passiert bei einer chemischen Reaktion?",
          options: ["Aus Ausgangsstoffen entstehen neue Stoffe", "Die Stoffe bleiben genau gleich", "Es passiert gar nichts"],
          correct: 0,
          why: "Richtig! Bei einer Reaktion werden aus Edukten neue Stoffe (Produkte) – zum Beispiel wird Holz zu Asche und Gasen.",
          hints: [
            "Schau dir die Abbildung an: links der Ausgangsstoff, rechts das Ergebnis.",
            "Wenn alles gleich bliebe, wäre es keine Reaktion.",
            "Aus Ausgangsstoffen (Edukten) entstehen neue Stoffe (Produkte)."
          ]
        }
      },
      {
        id: "exotherm-endotherm",
        title: "Energieumsatz: exotherm & endotherm",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M30 80 L90 80 L90 40" stroke="#dc2626" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M85 48 l5 -10 5 10" stroke="#dc2626" stroke-width="4" fill="none"/><text x="60" y="100" font-size="10" fill="#dc2626">exotherm → wärmer</text><path d="M130 40 L190 40 L190 80" stroke="#0284c7" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M185 72 l5 10 5 -10" stroke="#0284c7" stroke-width="4" fill="none"/><text x="160" y="100" font-size="10" fill="#0284c7">endotherm → kälter</text></g></svg>',
        card: "<h3>Jede Reaktion tauscht Energie aus</h3><p><b>Exotherm:</b> Die Reaktion gibt Energie ab – es wird <b>warm oder hell</b> (z. B. Verbrennen, Handwärmer).</p><p><b>Endotherm:</b> Die Reaktion nimmt Energie auf – es wird <b>kälter</b> (z. B. Kühlen mit einer Kältemischung aus Eis und Salz).</p>",
        question: {
          q: "Eine brennende Kerze wird warm und leuchtet. Das ist eine …",
          options: ["exotherme Reaktion (Energie wird frei)", "endotherme Reaktion (Energie wird aufgenommen)", "keine chemische Reaktion"],
          correct: 0,
          why: "Richtig! Die Kerze gibt Wärme und Licht ab – das ist eine exotherme Reaktion.",
          hints: [
            "Überlege: Wird es bei der Kerze wärmer oder kälter?",
            "Kälter wird es bei endothermen Reaktionen.",
            "Wärme und Licht abgeben = Energie frei = exotherm."
          ]
        }
      },
      {
        id: "brenndreieck",
        title: "Das Brenndreieck & Verbrennung",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><path d="M110 15 L195 95 L25 95 Z" fill="#fff7ed" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/><path d="M110 40c-7 10-13 15-13 23a13 13 0 1 0 26 0c0-8-6-13-13-23z" fill="#f59e0b"/><text x="110" y="10" font-size="11" text-anchor="middle" fill="#b45309">Wärme</text><text x="45" y="107" font-size="10" fill="#b45309">Brennstoff</text><text x="150" y="107" font-size="10" fill="#b45309">Sauerstoff</text></g></svg>',
        card: "<h3>Verbrennung braucht drei Dinge</h3><p>Damit etwas brennt, braucht es das <b>Brenndreieck</b>: <b>Brennstoff</b> (Holz, Wachs, Gas), <b>Sauerstoff</b> (aus der Luft) und <b>Wärme/Zündenergie</b>.</p><p>Bei der Verbrennung reagiert der Brennstoff mit Sauerstoff – eine <b>Oxidation</b>. Dabei entstehen meist <b>CO₂ und Wasser</b>; bei zu wenig Sauerstoff auch giftiges <b>CO</b>.</p>",
        question: {
          q: "Welche drei Dinge braucht ein Feuer (Brenndreieck)?",
          options: ["Brennstoff, Sauerstoff und Wärme", "Nur Wasser", "Nur Kälte und Wind"],
          correct: 0,
          why: "Richtig! Brennstoff + Sauerstoff + Wärme = Feuer. Fehlt eine Seite, erlischt es.",
          hints: [
            "Schau dir das Dreieck in der Abbildung an – an den drei Ecken stehen die drei Dinge.",
            "Wasser löscht Feuer, es ist nicht nötig, damit es brennt.",
            "Brennstoff + Sauerstoff + Wärme = Brenndreieck."
          ]
        }
      },
      {
        id: "masse-loeschen",
        title: "Massenerhaltung & Feuer löschen",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M110 20 L180 90 L40 90 Z" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round" stroke-dasharray="8 6"/><path d="M110 45c-7 10-13 15-13 23a13 13 0 1 0 26 0c0-8-6-13-13-23z" fill="#cbd5e1"/><path d="M25 25 l25 25 M50 25 L25 50" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><text x="110" y="107" font-size="10" fill="#dc2626">löschen = Dreieck-Seite weg</text></g></svg>',
        card: "<h3>Die Masse bleibt erhalten</h3><p>Beim Verbrennen ‚verschwindet‘ nichts: Das Gesetz von der <b>Erhaltung der Masse</b> sagt – die Gesamtmasse bleibt gleich (Asche + Gase wiegen zusammen so viel wie das Holz vorher).</p><p><b>Löschen:</b> Du entfernst eine Seite des Dreiecks – Wasser nimmt die Wärme, eine Decke nimmt den Sauerstoff. <b>Fettbrand nie mit Wasser löschen!</b></p>",
        question: {
          q: "Wie löschst du ein Feuer am besten?",
          options: ["Eine Seite des Brenndreiecks entfernen, z. B. den Sauerstoff wegnehmen", "Noch mehr Brennstoff dazugeben", "Einfach zuschauen"],
          correct: 0,
          why: "Richtig! Ohne Brennstoff, Sauerstoff oder Wärme erlischt das Feuer – deshalb löscht Wasser oder eine Decke.",
          hints: [
            "Schau dir das durchgestrichene Dreieck in der Abbildung an.",
            "Mehr Brennstoff macht das Feuer nur größer.",
            "Entziehe dem Feuer eine Seite des Dreiecks – z. B. Sauerstoff mit einer Löschdecke."
          ]
        }
      }
    ]
  },

  /* ============================ KLASSE 9–10 =========================== */
  {
    id: "atombau",
    grade: "9–10",
    version: "v1.0",
    title: "Atombau & Periodensystem",
    subtitle: "Kern, Hülle & Elementfamilien",
    keywords: "atombau atom kern hülle proton neutron elektron rutherford schalenmodell bohr valenzelektronen ordnungszahl isotop periodensystem pse ordnungsprinzip hauptgruppen alkalimetalle halogene edelgase metalle nichtmetalle periode gruppe",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="32" r="6" fill="currentColor" stroke="none"/><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)"/><circle cx="55" cy="20" r="3" fill="currentColor" stroke="none"/></svg>',
    sections: [
      {
        id: "kern-huelle",
        title: "Kern-Hülle-Modell",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="110" cy="55" r="18" fill="#fca5a5" stroke="#dc2626" stroke-width="3"/><circle cx="103" cy="50" r="4" fill="#dc2626"/><circle cx="117" cy="50" r="4" fill="#dc2626"/><circle cx="110" cy="62" r="4" fill="#dc2626"/><ellipse cx="110" cy="55" rx="55" ry="22" fill="none" stroke="#0284c7" stroke-width="3"/><circle cx="163" cy="42" r="4" fill="#0284c7"/><text x="110" y="20" font-size="11" fill="#dc2626">Kern: Protonen (+) & Neutronen</text><text x="110" y="106" font-size="11" fill="#0284c7">Hülle: Elektronen (−) auf Bahnen</text></g></svg>',
        card: "<h3>Atome bestehen aus Kern und Hülle</h3><p>Im <b>Kern</b> sitzen die positiv geladenen <b>Protonen</b> und die neutralen <b>Neutronen</b>. In der <b>Hülle</b> kreisen die negativ geladenen <b>Elektronen</b> (Rutherfords Streuversuch zeigte das 1911).</p><p>Ein Atom ist insgesamt <b>elektrisch neutral</b>: Protonen = Elektronen.</p>",
        question: {
          q: "Welche Teilchen sitzen im Atomkern?",
          options: ["Protonen und Neutronen", "Nur Elektronen", "Nur Protonen"],
          correct: 0,
          why: "Richtig! Im Kern sitzen Protonen (positiv) und Neutronen (neutral) – die Elektronen sind in der Hülle.",
          hints: [
            "Schau dir die Abbildung an: was ist in der Mitte?",
            "Elektronen kreisen außen in der Hülle, nicht im Kern.",
            "Im Kern: Protonen (+) und Neutronen (neutral)."
          ]
        }
      },
      {
        id: "schalen",
        title: "Schalenmodell & Ordnungszahl",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="110" cy="55" r="10" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/><circle cx="110" cy="55" r="26" fill="none" stroke="#0284c7" stroke-width="2"/><circle cx="110" cy="55" r="46" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 4"/><g fill="#0284c7"><circle cx="110" cy="29" r="3.5"/><circle cx="136" cy="55" r="3.5"/><circle cx="110" cy="81" r="3.5"/><circle cx="84" cy="55" r="3.5"/><circle cx="156" cy="55" r="3.5"/></g><text x="110" y="14" font-size="10" fill="#17324d">K-Schale</text><text x="110" y="106" font-size="10" text-anchor="middle" fill="#17324d">äußere Elektronen = Valenzelektronen</text></g></svg>',
        card: "<h3>Elektronen auf Schalen</h3><p>Die Elektronen bewegen sich auf <b>Schalen</b> um den Kern (Schalenmodell nach Bohr): K-Schale (2 Elektronen), L-Schale (8), M-Schale (8 …).</p><p>Die <b>Ordnungszahl</b> im Periodensystem = Zahl der <b>Protonen</b> = Zahl der Elektronen. Die <b>äußersten Elektronen</b> heißen <b>Valenzelektronen</b> – sie bestimmen das chemische Verhalten.</p>",
        question: {
          q: "Was gibt die Ordnungszahl eines Elements an?",
          options: ["Die Zahl der Protonen im Kern (und der Elektronen)", "Die Masse in Kilogramm", "Die Schmelztemperatur"],
          correct: 0,
          why: "Richtig! Ordnungszahl = Protonenanzahl = Elektronenzahl – so ist das PSE geordnet.",
          hints: [
            "Schau ins Periodensystem: die kleine Zahl oben am Element.",
            "Mit Kilogramm oder Grad Celsius hat die Ordnungszahl nichts zu tun.",
            "Ordnungszahl = Anzahl der Protonen im Kern (und Elektronen in der Hülle)."
          ]
        }
      },
      {
        id: "pse",
        title: "Das Periodensystem (PSE)",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" stroke-width="2"><rect x="10" y="10" width="26" height="26" rx="4" fill="#fecaca" stroke="#dc2626"/><text x="23" y="27" font-size="11" text-anchor="middle" fill="#991b1b">H</text><rect x="36" y="10" width="26" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7"/><text x="49" y="27" font-size="11" text-anchor="middle" fill="#075985">Li</text><rect x="10" y="36" width="26" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7"/><text x="23" y="53" font-size="11" text-anchor="middle" fill="#075985">Na</text><rect x="10" y="62" width="26" height="26" rx="4" fill="#e0f2fe" stroke="#0284c7"/><text x="23" y="79" font-size="11" text-anchor="middle" fill="#075985">K</text><rect x="192" y="10" width="20" height="88" rx="4" fill="#dcfce7" stroke="#16a34a"/><text x="202" y="88" font-size="10" text-anchor="middle" fill="#15803d" transform="rotate(-90 202 88)">Edelgase</text><text x="120" y="30" font-size="11" text-anchor="middle" fill="#17324d">Elemente mit ähnlichen</text><text x="120" y="46" font-size="11" text-anchor="middle" fill="#17324d">Eigenschaften stehen</text><text x="120" y="62" font-size="11" text-anchor="middle" fill="#17324d">untereinander (Gruppe)</text><text x="120" y="92" font-size="11" text-anchor="middle" fill="#17324d">waagerecht = Periode</text></g></svg>',
        card: "<h3>Das PSE ordnet alle Elemente</h3><p>Im <b>Periodensystem</b> stehen die Elemente nach ihrer <b>Ordnungszahl</b>. Senkrecht untereinander stehen <b>Gruppen</b> (Elementfamilien mit ähnlichen Eigenschaften), waagerecht die <b>Perioden</b>.</p><p>Links und in der Mitte meist <b>Metalle</b>, rechts oben <b>Nichtmetalle</b>.</p>",
        question: {
          q: "Elemente mit ähnlichen Eigenschaften stehen im PSE …",
          options: ["in derselben Spalte (Gruppe/Hauptgruppe)", "in derselben Zeile (Periode)", "zufällig verteilt"],
          correct: 0,
          why: "Richtig! Ähnliche Elemente stehen senkrecht untereinander – z. B. Li, Na, K in der Alkalimetall-Gruppe.",
          hints: [
            "Schau dir die Abbildung an: Li, Na und K stehen senkrecht.",
            "Waagerecht (Periode) ändert die Elektronenschalen.",
            "Dieselbe Spalte = Gruppe = ähnliche Eigenschaften."
          ]
        }
      },
      {
        id: "familien",
        title: "Wichtige Elementfamilien",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="10" y="12" width="60" height="86" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="3"/><text x="40" y="35" font-size="11" text-anchor="middle" fill="#1e40af">Alkalimetalle</text><text x="40" y="55" font-size="9" text-anchor="middle" fill="#1e40af">weich, reaktiv</text><text x="40" y="68" font-size="9" text-anchor="middle" fill="#1e40af">(Na, K)</text><rect x="80" y="12" width="60" height="86" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="3"/><text x="110" y="35" font-size="11" text-anchor="middle" fill="#854d0e">Halogene</text><text x="110" y="55" font-size="9" text-anchor="middle" fill="#854d0e">sehr reaktiv,</text><text x="110" y="68" font-size="9" text-anchor="middle" fill="#854d0e">bilden Salze (Cl)</text><rect x="150" y="12" width="60" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="180" y="35" font-size="11" text-anchor="middle" fill="#166534">Edelgase</text><text x="180" y="55" font-size="9" text-anchor="middle" fill="#166534">träge</text><text x="180" y="68" font-size="9" text-anchor="middle" fill="#166534">(He, Ne, Ar)</text></g></svg>',
        card: "<h3>Drei wichtige Hauptgruppen</h3><p><b>Alkalimetalle</b> (Gruppe 1: Na, K …): weich, sehr reaktiv mit Wasser. <b>Halogene</b> (Gruppe 17: F, Cl …): sehr reaktiv, bilden gern Salze. <b>Edelgase</b> (Gruppe 18: He, Ne, Ar …): <b>reaktionsträge</b>, weil die äußere Schale voll ist.</p>",
        question: {
          q: "Welche Elementfamilie ist besonders reaktionsträge (reagiert kaum)?",
          options: ["Die Edelgase (z. B. Helium, Neon, Argon)", "Die Alkalimetalle (z. B. Natrium)", "Die Halogene (z. B. Chlor)"],
          correct: 0,
          why: "Richtig! Edelgase haben eine volle Außenschale und reagieren deshalb kaum – deshalb leuchten sie z. B. in Lampen.",
          hints: [
            "Schau dir die drei Kästchen in der Abbildung an – welches ist ‚träge‘?",
            "Alkalimetalle und Halogene sind beide sehr reaktiv.",
            "Edelgase (Gruppe 18) reagieren kaum – sie sind reaktionsträge."
          ]
        }
      }
    ]
  },
  {
    id: "salze",
    grade: "9–10",
    version: "v1.0",
    title: "Salze & Ionenbindung",
    subtitle: "Vom Metall zum Salz",
    keywords: "salze ionen ionenbindung kation anion natrium chlor nacl ionengitter kristall gitter salzeigenschaften hart spröde schmelztemperatur leitfähigkeit lösung schmelze salzbildung neutralisation metall nichtmetall elektron",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><g><rect x="6" y="6" width="14" height="14" rx="3" fill="#93c5fd" stroke="#3b82f6"/><rect x="25" y="6" width="14" height="14" rx="3" fill="#fca5a5" stroke="#dc2626"/><rect x="44" y="6" width="14" height="14" rx="3" fill="#93c5fd" stroke="#3b82f6"/><rect x="6" y="25" width="14" height="14" rx="3" fill="#fca5a5" stroke="#dc2626"/><rect x="25" y="25" width="14" height="14" rx="3" fill="#93c5fd" stroke="#3b82f6"/><rect x="44" y="25" width="14" height="14" rx="3" fill="#fca5a5" stroke="#dc2626"/><rect x="6" y="44" width="14" height="14" rx="3" fill="#93c5fd" stroke="#3b82f6"/><rect x="25" y="44" width="14" height="14" rx="3" fill="#fca5a5" stroke="#dc2626"/><rect x="44" y="44" width="14" height="14" rx="3" fill="#93c5fd" stroke="#3b82f6"/></g></svg>',
    sections: [
      {
        id: "ionen",
        title: "Atome werden zu Ionen",
        media: { src: "assets/ionenbildung.svg", alt: "Elektronenübergang bei der Ionenbildung: Na gibt ein Elektron ab (Na⁺), Cl nimmt eines auf (Cl⁻)", source: "„Ionic bonding.svg“ von EliseEtc, CC BY-SA 3.0 – Wikimedia Commons" },
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="32" cy="30" r="15" fill="#bfdbfe" stroke="#3b82f6" stroke-width="3"/><text x="32" y="35" font-size="11" fill="#1e40af">Na</text><path d="M50 30h34" stroke="#64748b" stroke-width="3"/><path d="M79 25l7 5-7 5" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="67" y="18" font-size="10" fill="#dc2626">− e⁻</text><circle cx="108" cy="30" r="15" fill="#dbeafe" stroke="#0284c7" stroke-width="3" stroke-dasharray="4 3"/><text x="108" y="35" font-size="11" fill="#075985">Na⁺</text><text x="130" y="34" font-size="9" fill="#17324d">= Kation (+)</text><circle cx="32" cy="72" r="15" fill="#fecaca" stroke="#dc2626" stroke-width="3"/><text x="32" y="77" font-size="11" fill="#991b1b">Cl</text><path d="M50 72h34" stroke="#64748b" stroke-width="3"/><path d="M79 67l7 5-7 5" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="67" y="60" font-size="10" fill="#16a34a">+ e⁻</text><circle cx="108" cy="72" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="3" stroke-dasharray="4 3"/><text x="108" y="77" font-size="11" fill="#991b1b">Cl⁻</text><text x="130" y="76" font-size="9" fill="#17324d">= Anion (−)</text><text x="110" y="103" font-size="10" text-anchor="middle" fill="#64748b">Metall: − e⁻ · Nichtmetall: + e⁻</text></g></svg>',
        card: "<h3>Elektronen werden übertragen</h3><p><b>Metalle</b> (z. B. Natrium) geben gern Elektronen ab → positives Ion (<b>Kation</b>, Na⁺). <b>Nichtmetalle</b> (z. B. Chlor) nehmen gern Elektronen auf → negatives Ion (<b>Anion</b>, Cl⁻).</p>",
        question: {
          q: "Ein Natrium-Atom gibt ein Elektron ab. Was entsteht?",
          options: ["Ein positiv geladenes Ion (Kation, Na⁺)", "Ein negativ geladenes Ion (Anion)", "Ein Neutron"],
          correct: 0,
          why: "Richtig! Weniger Elektronen als Protonen = positiv geladen → Kation (Na⁺).",
          hints: [
            "Schau dir die Abbildung an: Na verliert ein e⁻ – was bleibt übrig?",
            "Ein Atom ohne Elektron ist positiv geladen.",
            "Elektron weg = positiv = Kation (Na⁺)."
          ]
        }
      },
      {
        id: "ionenbindung",
        title: "Ionenbindung & Ionengitter",
        media: { src: "assets/nacl-gitter.png", alt: "Kristallstruktur von Natriumchlorid (Ionengitter)", source: "„NaCl octahedra.svg“ von Goran_tek-en, CC BY-SA 4.0 – Wikimedia Commons" },
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><g stroke-width="2"><rect x="70" y="20" width="20" height="20" rx="4" fill="#93c5fd" stroke="#3b82f6"/><rect x="90" y="20" width="20" height="20" rx="4" fill="#fca5a5" stroke="#dc2626"/><rect x="110" y="20" width="20" height="20" rx="4" fill="#93c5fd" stroke="#3b82f6"/><rect x="70" y="40" width="20" height="20" rx="4" fill="#fca5a5" stroke="#dc2626"/><rect x="90" y="40" width="20" height="20" rx="4" fill="#93c5fd" stroke="#3b82f6"/><rect x="110" y="40" width="20" height="20" rx="4" fill="#fca5a5" stroke="#dc2626"/><rect x="70" y="60" width="20" height="20" rx="4" fill="#93c5fd" stroke="#3b82f6"/><rect x="90" y="60" width="20" height="20" rx="4" fill="#fca5a5" stroke="#dc2626"/><rect x="110" y="60" width="20" height="20" rx="4" fill="#93c5fd" stroke="#3b82f6"/></g><text x="40" y="32" font-size="9" fill="#1e40af">Na⁺</text><text x="132" y="52" font-size="9" fill="#991b1b">Cl⁻</text><path d="M60 30 h-18 M60 50 h-14 M60 70 h-18" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3"/><text x="110" y="105" font-size="10" text-anchor="middle" fill="#17324d">elektrische Anziehung → Ionengitter</text></g></svg>',
        card: "<h3>Plus und Minus ziehen sich an</h3><p>Kationen (+) und Anionen (−) ziehen sich <b>elektrisch</b> an – das ist die <b>Ionenbindung</b>. Dabei entsteht ein regelmäßiges <b>Ionengitter</b> (z. B. Kochsalz NaCl).</p>",
        question: {
          q: "Was hält die Ionen im Kochsalz-Kristall zusammen?",
          options: ["Die elektrische Anziehung zwischen positiven und negativen Ionen", "Magnetismus", "Klebstoff"],
          correct: 0,
          why: "Richtig! Plus und Minus ziehen sich elektrisch an – das ist die Ionenbindung im Ionengitter.",
          hints: [
            "Schau dir die Abbildung an: Na⁺ und Cl⁻ sitzen abwechselnd im Gitter.",
            "Zwischen + und − wirkt eine Kraft – welche?",
            "Die elektrische Anziehung zwischen Kationen und Anionen hält das Gitter zusammen."
          ]
        }
      },
      {
        id: "salzeigenschaften",
        title: "Typische Salzeigenschaften",
        media: { src: "assets/halit.jpg", alt: "Halit-Kristall (Steinsalz, NaCl) – Salze bilden Kristalle", source: "„Halite-rock-salt-inowroclaw-poland.jpg“ von Zbynek Burival, CC BY-SA 4.0 – Wikimedia Commons" },
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M60 30 l14 24 h-28z" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/><text x="60" y="105" font-size="10" fill="#17324d">hart & spröde</text><rect x="120" y="30" width="80" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M135 55 h50 M150 42 v26 M172 42 v26" stroke="#0284c7" stroke-width="3"/><text x="160" y="105" font-size="10" fill="#075985">leitfähig in Lösung</text></g></svg>',
        card: "<h3>So erkennst du Salze</h3><p>Salze sind meist <b>hart und spröde</b>, haben eine <b>hohe Schmelztemperatur</b> und leiten Strom <b>in wässriger Lösung oder in der Schmelze</b> – aber <b>nicht im festen Zustand</b> (die Ionen sitzen fest im Gitter).</p>",
        question: {
          q: "Leitet festes Kochsalz elektrischen Strom?",
          options: ["Nein – erst in Lösung oder Schmelze, wenn die Ionen beweglich sind", "Ja, immer", "Nur bei Kälte"],
          correct: 0,
          why: "Richtig! Im festen Salz sitzen die Ionen fest im Gitter – erst in Lösung/Schmelze können sie sich bewegen und leiten.",
          hints: [
            "Überlege: Wann können sich die Ionen bewegen?",
            "Im festen Gitter sitzen die Ionen fest an ihrem Platz.",
            "Erst in Lösung oder Schmelze sind die Ionen frei beweglich – dann leitet das Salz."
          ]
        }
      },
      {
        id: "salzbildung",
        title: "Wie Salze entstehen",
        media: { src: "assets/nacl-molekuel.png", alt: "NaCl als 3D-Molekülmodell (aus Natrium und Chlor entstanden)", source: "„Sodium-chloride-monomer-3D-vdW.png“ von Claudio Pistilli, Public Domain – Wikimedia Commons" },
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="15" y="35" width="55" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="42" y="60" font-size="11" fill="#991b1b">Metall</text><text x="80" y="60" font-size="18" fill="#17324d">+</text><rect x="100" y="35" width="55" height="40" rx="8" fill="#fef9c3" stroke="#eab308" stroke-width="3"/><text x="127" y="52" font-size="10" fill="#854d0e">Nichtmetall-</text><text x="127" y="64" font-size="10" fill="#854d0e">oxid</text><text x="165" y="60" font-size="18" fill="#17324d">→</text><rect x="180" y="35" width="30" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/><text x="195" y="60" font-size="11" fill="#166534">Salz</text><text x="110" y="100" font-size="10" fill="#17324d">z. B. Säure + Base → Salz + Wasser</text></g></svg>',
        card: "<h3>Verschiedene Wege zum Salz</h3><p>Salze entstehen z. B. aus <b>Metall + Nichtmetalloxid</b>, aus <b>Metall + Säure</b> oder bei der <b>Neutralisation</b>: <b>Säure + Base → Salz + Wasser</b> (z. B. Salzsäure + Natronlauge → Kochsalz + Wasser).</p>",
        question: {
          q: "Was entsteht bei der Neutralisation von Säure und Base?",
          options: ["Ein Salz und Wasser", "Nur Wasser", "Ein Metall"],
          correct: 0,
          why: "Richtig! Säure + Base → Salz + Wasser – die Lösung wird neutral (pH 7).",
          hints: [
            "Schau dir die Reaktionsgleichung in der Abbildung an.",
            "Bei der Neutralisation wird die ätzende Wirkung aufgehoben – es bleibt mehr als nur Wasser.",
            "Säure + Base → Salz + Wasser."
          ]
        }
      }
    ]
  },
  {
    id: "saeure-base",
    grade: "9–10",
    version: "v1.0",
    title: "Säuren, Basen & pH-Wert",
    subtitle: "Sauer, neutral, alkalisch",
    keywords: "säuren basen laugen pH-wert ph-skala neutralisation indikator rotkohl lackmus ph-papier sauer alkalisch ätzend zitrone essig seife natronlauge salzsäure neutral 0 14 protonen h+ oh-",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M14 10h36M20 10v14L10 44a8 8 0 0 0 7 12h30a8 8 0 0 0 7-12L44 24V10"/><path d="M18 40h28"/></svg>',
    sections: [
      {
        id: "saeur-alkalisch",
        title: "Sauer, neutral, alkalisch",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="15" y="35" width="55" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="42" y="55" font-size="11" fill="#991b1b">sauer</text><text x="42" y="72" font-size="9" fill="#991b1b">Zitrone, Essig</text><rect x="82" y="35" width="55" height="50" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/><text x="109" y="55" font-size="11" fill="#334155">neutral</text><text x="109" y="72" font-size="9" fill="#334155">Wasser</text><rect x="149" y="35" width="55" height="50" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="3"/><text x="176" y="55" font-size="11" fill="#1e40af">alkalisch</text><text x="176" y="72" font-size="9" fill="#1e40af">Seife, Lauge</text></g></svg>',
        card: "<h3>Alltag: sauer und alkalisch</h3><p><b>Saure Lösungen</b> schmecken sauer und fühlen sich ‚rau‘ an (Zitronensaft, Essig). <b>Alkalische Lösungen</b> (Laugen) fühlen sich seifig an (Seifenlösung, Natronlauge).</p><p>Beide können <b>ätzend</b> sein – im Labor immer Schutzbrille!</p>",
        question: {
          q: "Welche Lösung ist alkalisch (laugenhaft)?",
          options: ["Seifenlösung", "Zitronensaft", "Mineralwasser"],
          correct: 0,
          why: "Richtig! Seifenlösung ist alkalisch und fühlt sich seifig an – Zitronensaft ist sauer.",
          hints: [
            "Überlege: Was fühlt sich seifig an, wenn du Hände wäschst?",
            "Zitronensaft schmeckt sauer – das ist sauer, nicht alkalisch.",
            "Seife bildet eine alkalische (laugenhafte) Lösung."
          ]
        }
      },
      {
        id: "indikatoren",
        title: "Indikatoren zeigen die Farbe",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="20" y="30" width="50" height="55" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="45" y="62" font-size="10" fill="#991b1b">sauer</text><rect x="85" y="30" width="50" height="55" rx="8" fill="#ede9fe" stroke="#8b5cf6" stroke-width="3"/><text x="110" y="62" font-size="10" fill="#5b21b6">neutral</text><rect x="150" y="30" width="50" height="55" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="3"/><text x="175" y="62" font-size="10" fill="#1e40af">alkalisch</text><text x="110" y="105" font-size="10" fill="#17324d">z. B. Rotkohlsaft, Lackmus, pH-Papier</text></g></svg>',
        card: "<h3>Indikatoren verfärben sich</h3><p><b>Indikatoren</b> sind Farbstoffe, die ihre Farbe je nach Lösung ändern: <b>Rotkohlsaft</b> wird in Säure rot, in Lauge blau-grün; <b>Lackmus</b> rot/blau; <b>pH-Papier</b> zeigt die genaue Stufe.</p>",
        question: {
          q: "Was macht ein Indikator?",
          options: ["Er wechselt je nach sauer/alkalisch die Farbe", "Er misst die Temperatur", "Er leuchtet im Dunkeln"],
          correct: 0,
          why: "Richtig! Indikatoren wie Rotkohlsaft oder Lackmus zeigen durch Farbwechsel an, ob eine Lösung sauer, neutral oder alkalisch ist.",
          hints: [
            "Schau dir die drei farbigen Kästchen in der Abbildung an.",
            "Temperatur messen oder leuchten tut ein Indikator nicht.",
            "Indikator = Farbstoff, der bei sauer/alkalisch die Farbe wechselt."
          ]
        }
      },
      {
        id: "ph-skala",
        title: "Die pH-Skala",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif"><rect x="15" y="35" width="190" height="30" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="15" y="35" width="63" height="30" rx="8" fill="#fecaca"/><rect x="141" y="35" width="64" height="30" rx="8" fill="#bfdbfe"/><rect x="78" y="35" width="63" height="30" fill="#f1f5f9"/><text x="45" y="55" font-size="11" text-anchor="middle" fill="#991b1b">sauer</text><text x="109" y="55" font-size="11" text-anchor="middle" fill="#334155">neutral</text><text x="173" y="55" font-size="11" text-anchor="middle" fill="#1e40af">alkalisch</text><text x="15" y="85" font-size="10" fill="#17324d">0</text><text x="105" y="85" font-size="10" fill="#17324d">7</text><text x="200" y="85" font-size="10" fill="#17324d">14</text></g></svg>',
        card: "<h3>pH-Wert von 0 bis 14</h3><p>Der <b>pH-Wert</b> misst, wie sauer oder alkalisch eine Lösung ist: <b>pH < 7</b> = sauer, <b>pH = 7</b> = neutral (reines Wasser), <b>pH > 7</b> = alkalisch.</p><p>Je weiter von 7 entfernt, desto stärker die Wirkung.</p>",
        question: {
          q: "Welchen pH-Wert hat eine neutrale Lösung (z. B. reines Wasser)?",
          options: ["pH 7", "pH 0", "pH 14"],
          correct: 0,
          why: "Richtig! pH 7 ist neutral – darunter sauer, darüber alkalisch.",
          hints: [
            "Schau dir die Skala in der Abbildung an: wo steht ‚neutral‘?",
            "pH 0 ist stark sauer, pH 14 stark alkalisch.",
            "Neutral ist genau in der Mitte: pH 7."
          ]
        }
      },
      {
        id: "neutralisation",
        title: "Neutralisation",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><rect x="15" y="35" width="70" height="45" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/><text x="50" y="62" font-size="11" fill="#991b1b">Säure (H⁺)</text><text x="95" y="62" font-size="16" fill="#17324d">+</text><rect x="115" y="35" width="70" height="45" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="3"/><text x="150" y="62" font-size="11" fill="#1e40af">Base (OH⁻)</text><text x="110" y="100" font-size="10" fill="#17324d">→ Salz + Wasser · pH 7</text></g></svg>',
        card: "<h3>Säure + Base = Salz + Wasser</h3><p>Bei der <b>Neutralisation</b> reagieren Säure und Base miteinander: H⁺ + OH⁻ → H₂O. Es entsteht ein <b>Salz</b> und <b>Wasser</b>, der pH-Wert wird 7.</p><p>Anwendung: Antazida (gegen Sodbrennen), Kalk gegen sauren Boden, Abwasser neutralisieren.</p>",
        question: {
          q: "Was passiert bei der Neutralisation?",
          options: ["Säure und Base bilden zusammen Salz und Wasser (pH 7)", "Es entsteht Feuer", "Die Lösung wird salziger und saurer"],
          correct: 0,
          why: "Richtig! H⁺ + OH⁻ → H₂O – dabei entsteht Salz und Wasser, der pH-Wert wird neutral (7).",
          hints: [
            "Schau dir die Gleichung in der Abbildung an.",
            "Bei Neutralisation hebt sich die ätzende Wirkung gegenseitig auf – kein Feuer.",
            "Säure + Base → Salz + Wasser, pH 7."
          ]
        }
      }
    ]
  },
  {
    id: "organik",
    grade: "9–10",
    version: "v1.0",
    title: "Organische Chemie",
    subtitle: "Kohlenstoff, Erdöl & Kunststoffe",
    keywords: "organische chemie kohlenstoff kohlenwasserstoffe alkane methan ethan propan butan erdöl erdgas kohle fossile brennstoffe treibhauseffekt co2 kunststoffe kunststoff plastik polymer recycling erdölfraktion petrochemie",
    icon: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="14" r="7" fill="currentColor" stroke="none"/><circle cx="18" cy="38" r="7" fill="currentColor" stroke="none"/><circle cx="46" cy="38" r="7" fill="currentColor" stroke="none"/><path d="M32 21v8M27 32l-6 3M37 32l6 3" stroke-linecap="round"/></svg>',
    sections: [
      {
        id: "kohlenstoff",
        title: "Kohlenstoff – das besondere Element",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><circle cx="110" cy="55" r="22" fill="#334155"/><text x="110" y="61" font-size="16" fill="#fff">C</text><g stroke="#64748b" stroke-width="3" stroke-linecap="round"><path d="M110 33 v-12 M110 77 v12 M88 55 h-12 M132 55 h12"/></g><text x="110" y="15" font-size="10" fill="#17324d">bildet 4 Bindungen</text><text x="110" y="105" font-size="10" text-anchor="middle" fill="#17324d">C ist in allem Lebendigen!</text></g></svg>',
        card: "<h3>Die organische Chemie ist die Chemie des Kohlenstoffs</h3><p><b>Kohlenstoff (C)</b> kann <b>vier Bindungen</b> eingehen und dadurch riesige Ketten und Ringe bilden. Deshalb gibt es <b>Millionen organische Verbindungen</b> – in allem Lebendigen und in Kunststoffen.</p>",
        question: {
          q: "Wodurch ist Kohlenstoff in der organischen Chemie so besonders?",
          options: ["Er kann vier Bindungen eingehen und bildet Ketten/Ringe", "Er ist magnetisch", "Er leuchtet im Dunkeln"],
          correct: 0,
          why: "Richtig! Kohlenstoff bildet vier Bindungen – deshalb gibt es Millionen organische Verbindungen.",
          hints: [
            "Schau dir die Abbildung an: wie viele Striche gehen vom C aus?",
            "Magnetisch oder leuchtend ist Kohlenstoff nicht.",
            "Vier Bindungen → Ketten und Ringe → Millionen Verbindungen."
          ]
        }
      },
      {
        id: "alkane",
        title: "Alkane: Methan & Co.",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><g fill="#334155"><circle cx="40" cy="55" r="10"/><circle cx="70" cy="40" r="10"/><circle cx="100" cy="55" r="10"/><circle cx="130" cy="40" r="10"/><circle cx="160" cy="55" r="10"/></g><g stroke="#94a3b8" stroke-width="2"><path d="M40 55 h30 M70 40 l30 15 M100 55 l30 -15 M130 40 l30 15"/></g><text x="40" y="80" font-size="9" fill="#17324d">CH₄</text><text x="100" y="80" font-size="9" fill="#17324d">C₂H₆</text><text x="160" y="80" font-size="9" fill="#17324d">C₄H₁₀</text><text x="110" y="20" font-size="10" text-anchor="middle" fill="#17324d">Alkane: CH₄ · C₂H₆ · C₃H₈ · C₄H₁₀</text></g></svg>',
        card: "<h3>Alkane sind Kohlenwasserstoffe</h3><p><b>Alkane</b> bestehen nur aus <b>C und H</b> und sind <b>gesättigt</b> (nur Einfachbindungen): <b>Methan CH₄</b>, Ethan C₂H₆, Propan C₃H₈, Butan C₄H₁₀.</p><p>Sie brennen gut – deshalb nutzt man sie als <b>Brennstoffe</b> (Erdgas = hauptsächlich Methan).</p>",
        question: {
          q: "Woraus besteht Methan (Hauptbestandteil von Erdgas)?",
          options: ["Aus Kohlenstoff und Wasserstoff (CH₄)", "Aus Sauerstoff und Stickstoff", "Aus Eisen und Kupfer"],
          correct: 0,
          why: "Richtig! Methan ist CH₄ – ein Kohlenwasserstoff aus C und H, der gut brennt.",
          hints: [
            "Schau dir die Formel in der Abbildung an.",
            "Luft besteht aus Sauerstoff und Stickstoff – Methan nicht.",
            "Methan = CH₄: ein C-Atom und vier H-Atome."
          ]
        }
      },
      {
        id: "fossile-brennstoffe",
        title: "Fossile Brennstoffe & CO₂",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><ellipse cx="60" cy="80" rx="45" ry="20" fill="#78350f"/><text x="60" y="84" font-size="10" fill="#fde68a">Erdöl/Erdgas</text><path d="M110 70 q20 -25 40 -30 q-5 25 -25 35z" fill="#16a34a"/><g fill="#94a3b8"><circle cx="170" cy="35" r="12"/><circle cx="185" cy="28" r="9"/></g><text x="177" y="60" font-size="10" fill="#64748b">CO₂</text><text x="110" y="105" font-size="10" text-anchor="middle" fill="#dc2626">→ CO₂ + H₂O (Treibhauseffekt)</text></g></svg>',
        card: "<h3>Erdöl, Erdgas, Kohle</h3><p><b>Fossile Brennstoffe</b> (Erdöl, Erdgas, Kohle) entstanden aus abgestorbenen Pflanzen/Tieren über Millionen Jahre. Beim Verbrennen entsteht <b>CO₂</b> – das treibt den <b>Treibhauseffekt</b> an.</p>",
        question: {
          q: "Welches Gas entsteht beim Verbrennen fossiler Brennstoffe und fördert den Klimawandel?",
          options: ["Kohlenstoffdioxid (CO₂)", "Sauerstoff (O₂)", "Helium (He)"],
          correct: 0,
          why: "Richtig! Beim Verbrennen von Erdöl, Erdgas und Kohle entsteht CO₂ – ein Treibhausgas.",
          hints: [
            "Schau dir die Abbildung an: welches Gas steigt auf?",
            "Sauerstoff brauchen wir zum Atmen – er entsteht nicht beim Verbrennen.",
            "CO₂ (Kohlenstoffdioxid) entsteht bei der Verbrennung und erwärmt das Klima."
          ]
        }
      },
      {
        id: "kunststoffe",
        title: "Kunststoffe: Nutzen & Probleme",
        svg: '<svg viewBox="0 0 220 110"><g font-family="sans-serif" text-anchor="middle"><path d="M60 30 h50 v35 a10 10 0 0 1 -10 10 h-30 a10 10 0 0 1 -10 -10z" fill="#dbeafe" stroke="#3b82f6" stroke-width="3"/><text x="85" y="55" font-size="10" fill="#1e40af">Plastikflasche</text><path d="M150 35 a25 25 0 1 1 -18 42" fill="none" stroke="#16a34a" stroke-width="4"/><path d="M132 77 l2 -12 10 6z" fill="#16a34a"/><text x="160" y="95" font-size="10" fill="#15803d">Recycling</text><text x="110" y="107" font-size="10" fill="#17324d">leicht & haltbar – aber Plastikmüll!</text></g></svg>',
        card: "<h3>Kunststoffe aus Erdöl</h3><p><b>Kunststoffe (Plastik)</b> sind <b>Polymere</b> – riesige Moleküle aus Erdöl. Sie sind <b>leicht, billig, haltbar</b> und vielseitig (Verpackung, Kleidung, Geräte).</p><p>Problem: <b>Plastikmüll</b> in Meeren und Mikroplastik – deshalb: <b>vermeiden, wiederverwenden, recyceln!</b></p>",
        question: {
          q: "Welches ist ein großes Problem bei Kunststoffen?",
          options: ["Plastikmüll belastet Umwelt und Meere (Mikroplastik)", "Kunststoff ist zu schwer", "Kunststoff rostet sofort"],
          correct: 0,
          why: "Richtig! Plastikmüll und Mikroplastik sind ein großes Umweltproblem – deshalb recyceln und vermeiden!",
          hints: [
            "Überlege: Was passiert mit einer Plastikflasche in der Natur?",
            "Kunststoff ist gerade deshalb beliebt, weil er leicht ist – und rostet nicht.",
            "Plastikmüll in Meeren und Mikroplastik sind das Problem."
          ]
        }
      }
    ]
  }
];
