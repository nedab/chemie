/* ==========================================================================
 * media.js – Bild-Zuordnung pro Abschnitt: Schlüssel = "<topic-id>/<section-id>"
 * Alle Bilder liegen lokal in assets/ (offline-fähig) und stammen von
 * Wikimedia Commons – jeweils mit Lizenzangabe in "source".
 * Abschnitte ohne Eintrag nutzen ihr inline-SVG aus topics.js.
 * ========================================================================== */

const MEDIA = {
  /* ---- Klasse 5–6: Sicher im Chemieraum ---- */
  "labor-start/schutzausrustung": {
    src: "assets/schutzbrille.jpg",
    alt: "Schutzbrille im Chemielabor",
    source: "„Cool Science Glasses.jpg“, Alex Aqqexn, CC BY-SA 4.0 – Wikimedia Commons"
  },
  "labor-start/unfall": {
    src: "assets/augendusche.jpg",
    alt: "Augendusche im Chemieraum",
    source: "„Augendusche.jpg“, Karbohut, CC BY-SA 4.0 – Wikimedia Commons"
  },

  /* ---- Klasse 5–6: Stoffe & ihre Eigenschaften ---- */
  "stoffe/stoff-koerper": {
    src: "assets/beaker.jpg",
    alt: "Gläserne Laborbecher (Körper aus dem Stoff Glas)",
    source: "„Beakers.jpg“, CC BY-SA 2.5 – Wikimedia Commons"
  },
  "stoffe/dichte": {
    src: "assets/oel-wasser.jpg",
    alt: "Öl schwimmt als Schicht auf Wasser (kleinere Dichte)",
    source: "„Oil and water.jpg“, neekoh.fi, CC BY 2.0 – Wikimedia Commons"
  },

  /* ---- Klasse 5–6: Gemische trennen ---- */
  "trennen/sieben-magnet": {
    src: "assets/magnet.jpg",
    alt: "Eisensand wird von einem Magneten angezogen",
    source: "„Iron sand attracted to a magnet.jpg“, Jlahorn, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "trennen/filtrieren": {
    src: "assets/filtration.jpg",
    alt: "Büchnertrichter mit Filterpapier im Labor",
    source: "„Buchner funnel.jpg“, Alljal, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "trennen/verdampfen-destillieren": {
    src: "assets/destillation.png",
    alt: "Beschrifteter Destillationsapparat im Labor",
    source: "„Simple distillation apparatus labelled.svg“, Fadingblitz, CC0 – Wikimedia Commons"
  },

  /* ---- Klasse 7–8: Der Gasbrenner ---- */
  "brenner/aufbau": {
    src: "assets/bunsenbrenner.png",
    alt: "Gasbrenner (Bunsenbrenner) mit Beschriftung",
    source: "„Bunsenbrenner.svg“, Tobias Rütten, Metoc, CC BY-SA 2.5 – Wikimedia Commons"
  },
  "brenner/flammen": {
    src: "assets/blaue-flamme.jpg",
    alt: "Blaue Flamme (viel Luft, heiß)",
    source: "„Blue flame.jpg“, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "brenner/anjuenden": {
    src: "assets/gasflamme.jpg",
    alt: "Brennende Gasflamme",
    source: "„Gas flame.jpg“, George Shuklin, Public Domain – Wikimedia Commons"
  },
  "brenner/sicher-arbeiten": {
    src: "assets/feuerloescher.jpg",
    alt: "Roter Feuerlöscher an der Wand",
    source: "„Feuerlöscher.jpg“, Benspi1989, CC BY-SA 3.0 – Wikimedia Commons"
  },

  /* ---- Klasse 7–8: Teilchenmodell & Zustände ---- */
  "teilchen/schmelzen-erstarren": {
    src: "assets/eis-schmilzt.jpg",
    alt: "Eis schmilzt in der Sonne",
    source: "„Melting - Flickr - Trinity.jpg“, Rebecca Partington, CC BY-SA 2.0 – Wikimedia Commons"
  },
  "teilchen/verdampfen-kondensieren": {
    src: "assets/kondensation.jpg",
    alt: "Wassertröpfchen (Kondensation) an einer kalten Fläche",
    source: "„Condensation.jpg“, Olt54, Public Domain – Wikimedia Commons"
  },

  /* ---- Klasse 7–8: Chemische Reaktion & Feuer ---- */
  "reaktion/kennzeichen": {
    src: "assets/streichholz.jpg",
    alt: "Brennendes Streichholz – chemische Reaktion mit Flamme",
    source: "„Burning match.jpg“, Осадчая Екатерина, CC BY-SA 4.0 – Wikimedia Commons"
  },
  "reaktion/brenndreieck": {
    src: "assets/brenndreieck.png",
    alt: "Feuer-Dreieck: Brennstoff, Sauerstoff, Wärme",
    source: "„Fire triangle.svg“, Gustavb, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "reaktion/masse-loeschen": {
    src: "assets/feuerloescher2.jpg",
    alt: "Feuerlöscher – löschen durch Entfernen einer Dreieck-Seite",
    source: "„Fire extinguisher.jpg“, CC BY-SA 3.0 – Wikimedia Commons"
  },

  /* ---- Klasse 9–10: Atombau & Periodensystem ---- */
  "atombau/schalen": {
    src: "assets/bohr.png",
    alt: "Bohrsches Atommodell mit Elektronen auf Schalen",
    source: "„Bohr atom model.svg“, JabberWok, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "atombau/pse": {
    src: "assets/pse.png",
    alt: "Periodensystem der Elemente (deutsch beschriftet)",
    source: "„Periodensystem.svg“, Pnyx, CC0 – Wikimedia Commons"
  },
  "atombau/familien": {
    src: "assets/edelgase.jpg",
    alt: "Leuchtendes Neon-Schild – Edelgase leuchten in Entladungsröhren",
    source: "„Neon sign.jpg“, PLBechly, CC BY-SA 4.0 – Wikimedia Commons"
  },

  /* ---- Klasse 9–10: Säuren, Basen & pH ---- */
  "saeure-base/saeur-alkalisch": {
    src: "assets/zitronen.jpg",
    alt: "Zitronen – saurer Alltag",
    source: "„Lemons.jpg“, Andrew Comings, CC BY 2.0 – Wikimedia Commons"
  },
  "saeure-base/indikatoren": {
    src: "assets/rotkohl.jpg",
    alt: "Rotkohlsaft als Indikator: verschiedene Farben je nach pH",
    source: "„Red cabbage indicator.jpg“, Epaenurk, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "saeure-base/ph-skala": {
    src: "assets/ph-skala.jpg",
    alt: "pH-Skala von 0 bis 14 mit typischen Beispielen",
    source: "„PH scale.jpg“, Brightyellowjeans, CC BY-SA 4.0 – Wikimedia Commons"
  },
  "saeure-base/neutralisation": {
    src: "assets/burette.jpg",
    alt: "Brette/Tropfbürette bei einer Titration (Neutralisation im Labor)",
    source: "„Burette.jpg“, GOKLuLe, CC BY-SA 3.0 – Wikimedia Commons"
  },

  /* ---- Klasse 9–10: Organische Chemie ---- */
  "organik/kohlenstoff": {
    src: "assets/diamant-graphit.jpg",
    alt: "Diamant und Graphit – zwei Formen des Kohlenstoffs",
    source: "„Diamond and graphite.jpg“, Itub, CC BY-SA 3.0 – Wikimedia Commons"
  },
  "organik/alkane": {
    src: "assets/gasherd.jpg",
    alt: "Blaue Gasflamme am Herd (Methan/Erdgas verbrennt)",
    source: "„Gas stove flame.jpg“, Ivan Radic, CC BY 2.0 – Wikimedia Commons"
  },
  "organik/fossile-brennstoffe": {
    src: "assets/pumpjack.jpg",
    alt: "Ölförderpumpe (Pumpjack) im Ölfeld – fossile Brennstoffe",
    source: "„Pump Jack at the Lost Hills Oil Field…“, Richard Masoner / Cyclelicious, CC BY-SA 2.0 – Wikimedia Commons"
  },
  "organik/kunststoffe": {
    src: "assets/plastikmuell.jpg",
    alt: "Plastikmüll in der Umwelt – Problem der Kunststoffe",
    source: "„Plastic pollution.jpg“, Mandeiya flower, CC BY-SA 4.0 – Wikimedia Commons"
  }
};
