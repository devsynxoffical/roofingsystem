/*
  German market pages (/de, /de/berlin, /de/muenchen, /de/hamburg), written in German.
  Same rules as international.ts: our published case studies are US campaigns and are labelled
  as such; local facts are general, well-established facts; no invented local figures.
*/
import type { LandingDoc } from "./landings";

const UPDATED = "2026-12-08";

const DE_STATS: LandingDoc["stats"] = [
  { value: "127.500 $", label: "Abschlüsse in rund 60 Tagen (US-Kampagne, Dallas)", slug: "dallas-roofer-127500-closed-34-installs" },
  { value: "111.200 $", label: "Umsatz in 31 Tagen (US-Kampagne, Florida)", slug: "florida-roofer-111k-31-days" },
  { value: "850", label: "Anfragen in 8 Tagen (US-Kampagne, Texas)", slug: "texas-850-roofing-leads-8-days-7-60" },
  { value: "13,40 $", label: "Medianer Preis pro Anfrage, 18 US-Kampagnen", href: "/roofing-lead-cost-report-2026", source: "Bericht (Englisch)" },
];
const US_PROOF = ["dallas-roofer-127500-closed-34-installs", "florida-roofer-111k-31-days", "texas-850-roofing-leads-8-days-7-60", "1480-roofing-leads-4-77-cpl"];
const PROOF_NOTE = "Alle veröffentlichten Fallstudien stammen aus US-Kampagnen und sind auf Englisch. Ergebnisse aus Deutschland ergänzen wir, sobald sie veröffentlicht sind.";

const PROCESS: LandingDoc["process"] = [
  { title: "Einzugsgebiet festlegen", text: "Wir starten mit den Postleitzahlen, Orten oder dem Umkreis, den Ihre Kolonnen wirklich abdecken." },
  { title: "Lokales Angebot entwickeln", text: "Ein klares Angebot, etwa Dachsanierung oder Flachdachsanierung, mit Ihren Bewertungen und echten Baustellenfotos." },
  { title: "Anzeigen im eigenen Konto", text: "Facebook- und Instagram-Kampagnen unter Ihrem Firmennamen, abgerechnet in Euro über Ihr eigenes Werbekonto." },
  { title: "Einwilligung und Prüfung", text: "Das Formular holt eine DSGVO- und UWG-konforme Einwilligung ein, Telefonnummern werden vor dem Rückruf geprüft." },
  { title: "Schnelle Nachverfolgung", text: "Jede Anfrage landet in Ihrem CRM und bekommt innerhalb von Minuten eine Antwort, dann ruft Ihr Team an." },
  { title: "Wöchentliche Auswertung", text: "Kosten pro Anfrage, vereinbarte Termine und Aufträge, jede Woche ausgewertet, damit das Budget dorthin fließt, wo es wirkt." },
];

const COMPARE: LandingDoc["compare"] = {
  title: "Auftragsportale oder ein eigenes System",
  intro: "Viele Dachdecker nutzen Portale wie MyHammer. Das kann helfen, funktioniert aber anders.",
  bad: { title: "Auftragsportale", points: ["Mehrere Betriebe bewerben sich auf denselben Auftrag", "Kunden vergleichen vor allem den Preis", "Das Portal behält Kundenbeziehung und Daten", "Ohne Abo oder Gebühren keine Anfragen"] },
  good: { title: "Ihr eigenes System", points: ["Anzeigen laufen unter Ihrem Firmennamen", "Jede Anfrage gehört nur Ihrem Betrieb", "Werbekonto, Seiten und Daten bleiben bei Ihnen", "Nachverfolgung automatisch und bis zum Auftrag messbar"] },
};

const IN_HUB = { name: "International", path: "/international" };
const DE = { name: "Deutschland", path: "/de" };

export const deHub: LandingDoc = {
  slug: "de",
  path: "/de",
  locale: "de",
  title: "Marketing für Dachdecker: Mehr Anfragen und Aufträge",
  description:
    "Marketing für Dachdecker: Facebook- und Instagram-Werbung, eigene Landingpages und schnelle Nachverfolgung, damit Ihr Betrieb mehr Aufträge gewinnt.",
  eyebrow: "Marketing für Dachdecker",
  h1: "Marketing für Dachdecker: So gewinnen Dachdeckerbetriebe mehr Kunden",
  intro:
    "Viele Dachdeckerbetriebe leben von Empfehlungen und Portalen, auf denen mehrere Betriebe um denselben Auftrag konkurrieren. Wir bauen stattdessen ein System, das Ihnen gehört: Anzeigen unter Ihrem Namen, eine Landingpage für ein Angebot, geprüfte Anfragen mit sauberer Einwilligung und eine Antwort innerhalb von Minuten.",
  heroPoints: ["Angebote für Dachsanierung, Flachdach und Reparaturen", "Anfragen nur für Ihren Betrieb", "Einwilligung nach DSGVO und UWG"],
  market: "Deutschland",
  country: "Germany",
  serviceType: "Marketing und Kundengewinnung für Dachdecker, Deutschland",
  breadcrumb: "Deutschland",
  breadcrumbs: [IN_HUB, DE],
  stats: DE_STATS,
  answer: {
    q: "Wie gewinnen Dachdecker mehr Kunden?",
    a: "Dachdecker gewinnen mehr Kunden, wenn sie neben Empfehlungen eine eigene Anfragequelle aufbauen: Facebook- und Instagram-Anzeigen unter dem eigenen Firmennamen für Dachsanierung, Flachdach und Reparaturen, eine passende Landingpage mit Einwilligung nach DSGVO und UWG und ein Rückruf innerhalb von Minuten. So sinkt die Abhängigkeit von Portalen.",
  },
  problems: {
    title: "Warum Dachdeckerbetriebe zu wenig planbare Anfragen bekommen",
    intro: "Die Auftragsbücher sind oft voll, aber nicht mit den Aufträgen, die der Betrieb am liebsten hätte.",
    cards: [
      { icon: "users", title: "Portale mit Wettbewerb", text: "Auf Portalen bewerben sich mehrere Betriebe um denselben Auftrag." },
      { icon: "storm", title: "Sturm- und Hagelspitzen", text: "Nach Unwettern kommt eine Welle von Reparaturen, danach wird es ruhig." },
      { icon: "wallet", title: "Preisvergleich zuerst", text: "Kunden mit drei Angeboten entscheiden oft nur über den Preis." },
      { icon: "clock", title: "Langsamer Rückruf", text: "Wer auf dem Dach steht, kann nicht jede Anfrage sofort beantworten." },
    ],
  },
  features: {
    eyebrow: "So gehen wir vor",
    title: "Gebaut für deutsche Dächer und Hausbesitzer",
    intro: "Angebot und Anzeigen folgen den Aufträgen, die Ihr Betrieb wirklich will.",
    cards: [
      { icon: "building", title: "Dachsanierung", text: "Sanierung von Steildächern mit Ziegel oder Betondachstein, inklusive Dämmung." },
      { icon: "layers", title: "Flachdachsanierung", text: "Abdichtung und Sanierung von Flachdächern auf Häusern, Garagen und Anbauten." },
      { icon: "map", title: "PLZ-Targeting", text: "Anzeigen nur in den Postleitzahlen und Orten, die Sie anfahren." },
      { icon: "shield", title: "Saubere Einwilligung", text: "Klare Einwilligung zur Kontaktaufnahme und geprüfte Telefonnummern." },
    ],
  },
  proofTitle: "Veröffentlichte Ergebnisse (US-Kampagnen)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: PROCESS,
  compare: COMPARE,
  guide: [
    {
      id: "de-markt",
      title: "Der Dachdeckermarkt in Deutschland in Kürze",
      body: [
        "Das Dachdeckerhandwerk ist in Deutschland zulassungspflichtig: Wer einen Betrieb führt, braucht in der Regel den Meistertitel oder eine gleichwertige Qualifikation und die Eintragung in die Handwerksrolle. Viele Hausbesitzer achten außerdem auf die Mitgliedschaft in der Innung, die im [Zentralverband des Deutschen Dachdeckerhandwerks](https://www.dachdecker.org/) organisiert ist.",
        "Die meisten Wohnhäuser haben Steildächer mit Tondachziegeln oder Betondachsteinen, dazu kommen Flachdächer auf Mehrfamilienhäusern, Garagen und Anbauten. Energetische Sanierung mit Dämmung wird über die Bundesförderung für effiziente Gebäude (BEG) gefördert, und viele Dachsanierungen werden mit einer Photovoltaikanlage verbunden. Förderbedingungen ändern sich, deshalb prüfen wir sie vor jeder Anzeige.",
      ],
    },
    {
      id: "de-staedte",
      title: "Städteseiten in Deutschland",
      body: ["Jede Städteseite beschreibt die typischen Gebäude, das Wetter und die Gebiete, die wir ansprechen."],
      table: {
        head: ["Stadt", "Seite", "Typische Aufträge"],
        rows: [
          ["Berlin", "[Dachdecker Kunden gewinnen in Berlin](/de/berlin)", "Altbau, Dachausbau, Flachdächer auf Mehrfamilienhäusern"],
          ["München", "[Dachdecker Kunden gewinnen in München](/de/muenchen)", "Hagelschäden, Dachsanierung, Schneelast"],
          ["Hamburg", "[Dachdecker Kunden gewinnen in Hamburg](/de/hamburg)", "Sturm und Regen, Flachdach, Klinkerhäuser"],
        ],
      },
    },
    {
      id: "de-recht",
      title: "DSGVO und UWG: was Ihr Anfrageformular braucht",
      body: [
        "Werbliche E-Mails und SMS an Verbraucher brauchen nach dem Gesetz gegen den unlauteren Wettbewerb (UWG) in der Regel eine ausdrückliche vorherige Einwilligung, und die DSGVO verlangt eine klare Information darüber, wer die Daten nutzt und wofür. Für E-Mails hat sich das Double-Opt-in-Verfahren als Nachweis bewährt. Die Antwort auf die konkrete Anfrage des Kunden ist etwas anderes als laufende Werbung. Dies ist eine Zusammenfassung, keine Rechtsberatung.",
      ],
      steps: [
        "**Firma und Datenschutzerklärung** im Formular nennen und verlinken.",
        "**Einwilligung klar abfragen**, mit einem nicht vorausgewählten Kästchen.",
        "**Schnell auf die Anfrage antworten**, etwa mit einem Terminvorschlag.",
        "**Einwilligung dokumentieren**, mit Datum und Formular im CRM.",
        "**Abmeldung einfach machen**, in jeder werblichen Nachricht.",
      ],
    },
    {
      id: "de-ergebnisse",
      title: "Unsere Ergebnisse bisher",
      body: [
        "Alle veröffentlichten Fallstudien stammen aus US-Kampagnen, zum Beispiel ein Dachdeckerbetrieb in Dallas mit [127.500 $ Abschlüssen und 34 neuen Dächern in rund 60 Tagen](/case-studies/dallas-roofer-127500-closed-34-installs) (Fallstudie auf Englisch). Wir nennen diese Zahlen nicht als Prognose für Deutschland, denn Werbekosten und Kaufverhalten unterscheiden sich. Die Methode ist dieselbe: klares Angebot, echte Bilder, passende Landingpage, geprüfte Anfragen und schnelle Nachverfolgung.",
      ],
    },
  ],
  faqs: [
    { q: "Funktioniert Facebook-Werbung für Dachdecker?", a: "Sie kann gut funktionieren, wenn die Anzeige ein konkretes Angebot macht, echte fertige Dächer zeigt und auf eine passende Seite führt, und wenn der Betrieb innerhalb von Minuten zurückruft. Unsere veröffentlichten Ergebnisse stammen aus US-Kampagnen, deshalb nennen wir keine deutschen Kosten pro Anfrage." },
    { q: "Was unterscheidet das von MyHammer und anderen Portalen?", a: "Auf Portalen bewerben sich oft mehrere Betriebe um denselben Auftrag, und das Portal behält die Kundenbeziehung. Mit einem eigenen System laufen die Anzeigen unter Ihrem Namen, jede Anfrage gehört nur Ihrem Betrieb, und alle Daten bleiben in Ihren Konten." },
    { q: "Darf ich Interessenten per SMS oder E-Mail nachfassen?", a: "Die Antwort auf die konkrete Anfrage ist in der Regel unproblematisch. Für laufende werbliche E-Mails und SMS verlangt das UWG meist eine ausdrückliche Einwilligung. Unsere Formulare holen sie klar ein, die rechtliche Prüfung Ihres Ablaufs übernimmt aber Ihr Berater." },
    { q: "Können die Anzeigen nur in meinem Einzugsgebiet laufen?", a: "Ja. Die Anzeigen lassen sich auf Postleitzahlen, Orte oder einen Umkreis um Ihren Betrieb begrenzen, und das Budget kann zu den Gebieten wandern, aus denen die meisten Termine und Aufträge kommen." },
    { q: "Für welche Städte gibt es eigene Seiten?", a: "Für Berlin, München und Hamburg gibt es eigene Seiten. Kampagnen können in ganz Deutschland laufen, weitere Seiten für Städte und Regionen wie Köln, Frankfurt oder das Ruhrgebiet folgen, sobald die Arbeit in Deutschland wächst." },
  ],
  related: [
    { href: "/de/berlin", label: "Dachdecker Berlin", text: "Altbau, Dachausbau und Flachdach" },
    { href: "/de/muenchen", label: "Dachdecker München", text: "Hagel, Sanierung und Schneelast" },
    { href: "/de/hamburg", label: "Dachdecker Hamburg", text: "Sturm, Regen und Flachdach" },
    { href: "/international", label: "Alle Märkte (Englisch)", text: "UK, Australien, Kanada, VAE" },
  ],
  updated: UPDATED,
  formTitle: "Kostenlose Marktanalyse für Ihren Betrieb",
};

export const berlin: LandingDoc = {
  slug: "berlin",
  path: "/de/berlin",
  locale: "de",
  title: "Dachdecker Kunden gewinnen in Berlin: Mehr Anfragen",
  description:
    "Mehr Anfragen für Dachdecker in Berlin: Anzeigen für Dachsanierung, Dachausbau und Flachdach im Altbau, unter Ihrem Namen und mit schneller Nachverfolgung.",
  eyebrow: "Dachdecker Kunden gewinnen in Berlin",
  h1: "Dachdecker in Berlin: So gewinnen Sie mehr Kunden",
  intro:
    "Berlin ist eine Stadt der Mehrfamilienhäuser. Viele Altbauten haben Flachdächer oder flach geneigte Dächer, Dachgeschosse werden ausgebaut, und in vielen Kiezen gelten Denkmalschutz und Erhaltungsrecht. Wir bauen Anzeigen und Nachverfolgung rund um die Aufträge, die Berliner Dachdecker suchen.",
  heroPoints: ["Angebote für Flachdach und Dachausbau", "Targeting nach Bezirken und PLZ", "Ansprache von Eigentümern und Verwaltungen"],
  market: "Berlin, Deutschland",
  country: "Germany",
  areaCity: { name: "Berlin", state: "Berlin" },
  serviceType: "Kundengewinnung für Dachdecker, Berlin",
  breadcrumb: "Berlin",
  breadcrumbs: [IN_HUB, DE, { name: "Berlin", path: "/de/berlin" }],
  stats: DE_STATS,
  answer: {
    q: "Wie gewinnen Dachdecker in Berlin mehr Kunden?",
    a: "Dachdecker in Berlin gewinnen mehr Kunden mit Anzeigen unter dem eigenen Namen in den Bezirken, die sie anfahren, mit getrennten Angeboten für Eigentümer von Einfamilienhäusern und für Hausverwaltungen von Mehrfamilienhäusern, und mit einer Antwort innerhalb von Minuten. Fragen zu Gebäudetyp und Denkmalschutz im Formular sparen unnötige Besichtigungen.",
  },
  problems: {
    title: "Was die Nachfrage in Berlin prägt",
    intro: "Altbau, Verwaltungen und eine große Stadt.",
    cards: [
      { icon: "building", title: "Mehrfamilienhäuser", text: "Viele Aufträge kommen von Hausverwaltungen und Eigentümergemeinschaften." },
      { icon: "layers", title: "Flachdächer und Dachausbau", text: "Flache Dächer auf Altbauten und ausgebaute Dachgeschosse prägen die Arbeit." },
      { icon: "shield", title: "Denkmalschutz", text: "In geschützten Gebäuden und Gebieten braucht es oft eine Genehmigung." },
      { icon: "map", title: "Weite Wege", text: "Zwölf Bezirke und viel Verkehr, das Targeting muss zu Ihren Kolonnen passen." },
    ],
  },
  features: {
    eyebrow: "Targeting in Berlin",
    title: "Gebaut für die Berliner Bezirke",
    intro: "Getrennte Angebote für Eigentümer und Verwaltungen.",
    cards: [
      { icon: "layers", title: "Flachdachsanierung", text: "Angebote für Abdichtung und Sanierung von Flachdächern." },
      { icon: "building", title: "Dachausbau und Dämmung", text: "Angebote für Ausbau und energetische Sanierung." },
      { icon: "users", title: "Hausverwaltungen", text: "Eine eigene Kampagne für Verwaltungen und Eigentümergemeinschaften." },
      { icon: "map", title: "Bezirke als Anzeigengruppen", text: "Jeder Bezirk oder jede Gruppe von Bezirken mit eigenem Budget." },
    ],
  },
  proofTitle: "Veröffentlichte Ergebnisse (US-Kampagnen)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: PROCESS,
  compare: COMPARE,
  guide: [
    {
      id: "berlin-auftraege",
      title: "Welche Aufträge in Berlin gefragt sind",
      body: [
        "Berlin hat einen großen Bestand an Altbauten und Mehrfamilienhäusern, viele davon mit flachen oder flach geneigten Dächern. Dazu kommen ausgebaute Dachgeschosse, Gründerzeitbauten mit Denkmalschutz und Einfamilienhäuser in den Außenbezirken. Daraus ergeben sich zwei Zielgruppen: private Eigentümer und Hausverwaltungen.",
        "Für Gebäude unter Denkmalschutz ist oft eine Genehmigung der zuständigen Denkmalbehörde nötig, bevor Material oder Form des Daches geändert werden. Eine Frage zum Gebäude im Formular hilft Ihrem Team, das vor der Besichtigung zu klären.",
      ],
    },
    {
      id: "berlin-zielgruppen",
      title: "Zwei Zielgruppen, zwei Kampagnen",
      body: ["Eigentümer und Verwaltungen entscheiden unterschiedlich."],
      table: {
        head: ["Zielgruppe", "Was zählt", "Passendes Angebot"],
        rows: [
          ["Private Eigentümer", "Dichtes Dach, Dämmung, fairer Preis", "Dachsanierung oder Reparatur für ein Haus"],
          ["Hausverwaltungen und WEG", "Zuverlässigkeit, Dokumentation, Termine", "Dachinspektion und Wartungsvertrag"],
          ["Bauträger und Ausbau", "Planbare Ausführung", "Dachausbau und energetische Sanierung"],
        ],
      },
    },
    {
      id: "berlin-ergebnisse",
      title: "Unsere Ergebnisse bisher",
      body: ["Unsere veröffentlichten Fallstudien stammen aus US-Kampagnen, etwa [850 Anfragen in 8 Tagen für einen Betrieb in Texas](/case-studies/texas-850-roofing-leads-8-days-7-60) (Englisch). Diese Zahlen sind keine Prognose für Berlin. Den Ansatz für Deutschland und die rechtlichen Grundlagen finden Sie unter [Marketing für Dachdecker](/de)."],
    },
  ],
  faqs: [
    { q: "Welche Berliner Bezirke können Sie ansprechen?", a: "Alle zwölf Bezirke oder nur die Postleitzahlen, die Ihre Kolonnen anfahren. Jeder Bezirk oder jede Gruppe von Bezirken kann eine eigene Anzeigengruppe bekommen, damit Sie sehen, woher Termine und Aufträge kommen." },
    { q: "Lohnt sich eine eigene Kampagne für Hausverwaltungen?", a: "In Berlin oft ja, weil viele Dächer zu Mehrfamilienhäusern gehören. Verwaltungen achten auf Zuverlässigkeit und Dokumentation, private Eigentümer eher auf Preis und Ergebnis, deshalb wirken getrennte Angebote meist besser als eine allgemeine Anzeige." },
    { q: "Was ist bei Denkmalschutz zu beachten?", a: "Bei denkmalgeschützten Gebäuden ist oft eine Genehmigung nötig, bevor Material oder Form des Daches geändert wird. Eine Frage zum Gebäude im Formular hilft, das vor der Besichtigung zu klären." },
    { q: "Gibt es Fallstudien aus Berlin?", a: "Noch nicht. Alle veröffentlichten Fallstudien stammen aus US-Kampagnen und sind auf Englisch. Sie zeigen, was das System in den USA erreicht hat, sind aber keine Prognose für Berlin." },
    { q: "Wie schnell sollte ich auf Anfragen reagieren?", a: "Am besten innerhalb von Minuten. Viele Berliner holen mehrere Angebote ein, und der Betrieb, der zuerst antwortet und einen Termin vereinbart, hat einen klaren Vorteil. Eine automatische Nachricht hält die Anfrage warm, bis Ihr Team anruft." },
  ],
  related: [
    { href: "/de", label: "Marketing für Dachdecker", text: "Der Ansatz für Deutschland" },
    { href: "/de/muenchen", label: "Dachdecker München", text: "Hagel und Sanierung" },
    { href: "/de/hamburg", label: "Dachdecker Hamburg", text: "Sturm und Regen" },
    { href: "/international", label: "Alle Märkte (Englisch)", text: "UK, Australien, Kanada, VAE" },
  ],
  updated: UPDATED,
  formTitle: "Kostenlose Analyse für Berlin",
};

export const muenchen: LandingDoc = {
  slug: "muenchen",
  path: "/de/muenchen",
  locale: "de",
  title: "Dachdecker Kunden gewinnen in München: Mehr Anfragen",
  description:
    "Mehr Anfragen für Dachdecker in München: Anzeigen für Hagelschäden, Dachsanierung und Dämmung, unter Ihrem Namen und mit schneller Nachverfolgung.",
  eyebrow: "Dachdecker Kunden gewinnen in München",
  h1: "Dachdecker in München: So gewinnen Sie mehr Kunden",
  intro:
    "München liegt in einer Region, die immer wieder schwere Hagelunwetter erlebt. Der Hagelsturm vom Juli 1984 gilt bis heute als eines der teuersten Unwetter der deutschen Versicherungsgeschichte. Dazu kommen Schneelasten im Winter und hohe Ansprüche an Qualität. Wir bauen Anzeigen rund um Hagelschäden, Dachsanierung und Dämmung.",
  heroPoints: ["Hagelkampagnen, bereit vor dem Sommer", "Angebote für Dachsanierung und Dämmung", "Targeting in München und Umland"],
  market: "München, Deutschland",
  country: "Germany",
  areaCity: { name: "München", state: "Bayern" },
  serviceType: "Kundengewinnung für Dachdecker, München",
  breadcrumb: "München",
  breadcrumbs: [IN_HUB, DE, { name: "München", path: "/de/muenchen" }],
  stats: DE_STATS,
  answer: {
    q: "Wie gewinnen Dachdecker in München mehr Kunden?",
    a: "Dachdecker in München gewinnen mehr Kunden mit einer vorbereiteten Hagelkampagne, die nach einem Unwetter in den betroffenen Gebieten startet, und mit Angeboten für Dachsanierung und Dämmung im übrigen Jahr, alles unter dem eigenen Namen und mit einer Antwort innerhalb von Minuten.",
  },
  problems: {
    title: "Was die Nachfrage in München prägt",
    intro: "Hagel im Sommer, Schnee im Winter.",
    cards: [
      { icon: "storm", title: "Hagelunwetter", text: "Schwere Gewitter mit Hagel beschädigen Dächer in ganzen Vierteln." },
      { icon: "building", title: "Schneelast", text: "Im Winter belasten Schnee und Frost Dach und Entwässerung." },
      { icon: "wallet", title: "Hohe Ansprüche", text: "Kunden erwarten Qualität und vergleichen sorgfältig." },
      { icon: "map", title: "Stadt und Umland", text: "Viele Aufträge liegen im Umland, das Targeting muss Ihre Wege abbilden." },
    ],
  },
  features: {
    eyebrow: "Targeting in München",
    title: "Gebaut für Hagel und Sanierung",
    intro: "Bereit vor dem Unwetter, fokussiert auf die betroffenen Gebiete.",
    cards: [
      { icon: "storm", title: "Hagelkampagne", text: "Vorbereitet und nach einem Unwetter in den betroffenen Gebieten gestartet." },
      { icon: "building", title: "Dachsanierung", text: "Sanierung mit Dämmung, auf Wunsch kombiniert mit Photovoltaik." },
      { icon: "shield", title: "Meisterbetrieb zeigen", text: "Meistertitel, Innung und Bewertungen auf der Landingpage." },
      { icon: "repeat", title: "Lange Nachverfolgung", text: "Mehrere Wochen Nachfassen, während Kunden auf die Versicherung warten." },
    ],
  },
  proofTitle: "Veröffentlichte Ergebnisse (US-Kampagnen)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: PROCESS,
  compare: COMPARE,
  guide: [
    {
      id: "muenchen-hagel",
      title: "Hagel und Dächer in München",
      body: [
        "Der Hagelsturm vom 12. Juli 1984 traf München mit großen Hagelkörnern und gilt bis heute als eines der teuersten Unwetter der deutschen Versicherungsgeschichte. Schwere Gewitter mit Hagel treten in Südbayern immer wieder auf, vor allem in den Sommermonaten, und danach brauchen viele Dächer eine Prüfung oder Reparatur.",
        "Im Winter kommen Schneelasten dazu, die je nach Lage höher sind als im Norden Deutschlands. Für Sanierungen ist die Kombination aus neuer Eindeckung, Dämmung und Photovoltaik gefragt.",
      ],
    },
    {
      id: "muenchen-plan",
      title: "Eine Hagelkampagne für München",
      body: ["Viele Betriebe verlieren Hagelaufträge, weil sie erst Tage nach dem Unwetter werben."],
      steps: [
        "**Anzeige und Seite vor dem Sommer vorbereiten**, mit Fotos eigener Reparaturen.",
        "**Unwetterwarnungen des Deutschen Wetterdienstes** im Blick behalten.",
        "**Nach dem Unwetter in den betroffenen Gebieten starten.**",
        "**Im Formular nach Dringlichkeit fragen**: Wasser im Haus zuerst.",
        "**Wochenlang nachfassen**, denn Versicherungsfälle dauern.",
      ],
    },
    {
      id: "muenchen-ergebnisse",
      title: "Unsere Ergebnisse bisher",
      body: ["Unsere veröffentlichten Fallstudien stammen aus US-Kampagnen, darunter Kampagnen nach Sturm und Hagel in Texas ([Storm damage leads](/storm-damage-leads), Englisch). Diese Zahlen sind keine Prognose für München. Den Ansatz für Deutschland finden Sie unter [Marketing für Dachdecker](/de)."],
    },
  ],
  faqs: [
    { q: "Wann sollten Dachdecker in München für Hagelschäden werben?", a: "Die Kampagne sollte vor dem Sommer fertig sein, weil schwere Gewitter mit Hagel in Südbayern vor allem in den Sommermonaten auftreten. Nach einem Unwetter startet sie dann sofort in den betroffenen Gebieten." },
    { q: "Können die Anzeigen nur in betroffenen Vierteln laufen?", a: "Ja. Nach einem Unwetter lässt sich die Kampagne auf die betroffenen Stadtteile, Postleitzahlen oder Gemeinden im Umland begrenzen, damit das Budget bei den Hausbesitzern ankommt, die wirklich eine Prüfung oder Reparatur brauchen." },
    { q: "Wie hebe ich mich von Kolonnen von außerhalb ab?", a: "Mit lokalen Belegen: Meistertitel, Innungsmitgliedschaft, Bewertungen und fertige Dächer in der Region. Hausbesitzer, die nach einem Unwetter unsicher sind, vertrauen eher einem Betrieb, der auch nächstes Jahr noch da ist." },
    { q: "Gibt es Fallstudien aus München?", a: "Noch nicht. Alle veröffentlichten Fallstudien stammen aus US-Kampagnen und sind auf Englisch. Sie zeigen, was das System in den USA erreicht hat, sind aber keine Prognose für München." },
    { q: "Kann ich Dachsanierung mit Förderung bewerben?", a: "Energetische Sanierung kann über die Bundesförderung für effiziente Gebäude gefördert werden. Weil sich Bedingungen ändern, prüfen wir den aktuellen Stand vor jeder Anzeige und versprechen keine Förderung, die nicht sicher ist." },
  ],
  related: [
    { href: "/de", label: "Marketing für Dachdecker", text: "Der Ansatz für Deutschland" },
    { href: "/de/berlin", label: "Dachdecker Berlin", text: "Altbau und Flachdach" },
    { href: "/de/hamburg", label: "Dachdecker Hamburg", text: "Sturm und Regen" },
    { href: "/international", label: "Alle Märkte (Englisch)", text: "UK, Australien, Kanada, VAE" },
  ],
  updated: UPDATED,
  formTitle: "Kostenlose Analyse für München",
};

export const hamburg: LandingDoc = {
  slug: "hamburg",
  path: "/de/hamburg",
  locale: "de",
  title: "Dachdecker Kunden gewinnen in Hamburg: Mehr Anfragen",
  description:
    "Mehr Anfragen für Dachdecker in Hamburg: Anzeigen für Sturmschäden, Flachdach und Dachsanierung, unter Ihrem Namen und mit schneller Nachverfolgung.",
  eyebrow: "Dachdecker Kunden gewinnen in Hamburg",
  h1: "Dachdecker in Hamburg: So gewinnen Sie mehr Kunden",
  intro:
    "Hamburg liegt im windreichen Norden. Herbst- und Winterstürme lösen Ziegel, Regen findet jede undichte Stelle, und die Stadt hat viele Klinkerhäuser, Mehrfamilienhäuser mit Flachdächern und im Umland auch Reetdächer. Wir bauen Anzeigen rund um Sturmschäden, Flachdach und Sanierung.",
  heroPoints: ["Sturmkampagnen für Herbst und Winter", "Angebote für Flachdach und Sanierung", "Targeting in Hamburg und Umland"],
  market: "Hamburg, Deutschland",
  country: "Germany",
  areaCity: { name: "Hamburg", state: "Hamburg" },
  serviceType: "Kundengewinnung für Dachdecker, Hamburg",
  breadcrumb: "Hamburg",
  breadcrumbs: [IN_HUB, DE, { name: "Hamburg", path: "/de/hamburg" }],
  stats: DE_STATS,
  answer: {
    q: "Wie gewinnen Dachdecker in Hamburg mehr Kunden?",
    a: "Dachdecker in Hamburg gewinnen mehr Kunden mit Anzeigen unter dem eigenen Namen in den Stadtteilen und Gemeinden, die sie anfahren, mit einer Sturmschaden-Kampagne für Herbst und Winter und Angeboten für Flachdach und Dachsanierung im übrigen Jahr, und mit einer Antwort innerhalb von Minuten.",
  },
  problems: {
    title: "Was die Nachfrage in Hamburg prägt",
    intro: "Wind, Regen und viele unterschiedliche Gebäude.",
    cards: [
      { icon: "storm", title: "Herbst- und Winterstürme", text: "Stürme lösen Ziegel und beschädigen Dachränder und Abdeckungen." },
      { icon: "layers", title: "Viel Regen", text: "Dauerregen macht kleine Schäden schnell zu Wasserschäden." },
      { icon: "building", title: "Gemischter Bestand", text: "Klinkerhäuser, Mehrfamilienhäuser mit Flachdach und Neubauten." },
      { icon: "clock", title: "Dringende Anrufe", text: "Nach einem Sturm gewinnt der Betrieb, der zuerst antwortet." },
    ],
  },
  features: {
    eyebrow: "Targeting in Hamburg",
    title: "Gebaut für Wind und Regen",
    intro: "Reparaturen nach dem Sturm, Sanierungen im übrigen Jahr.",
    cards: [
      { icon: "storm", title: "Sturmkampagne", text: "Vorbereitet und nach einem Sturm in den betroffenen Gebieten gestartet." },
      { icon: "layers", title: "Flachdach", text: "Abdichtung und Sanierung von Flachdächern auf Mehrfamilienhäusern und Anbauten." },
      { icon: "building", title: "Dachsanierung", text: "Neueindeckung mit Dämmung für Einfamilienhäuser." },
      { icon: "map", title: "Stadtteile und Umland", text: "Eigene Anzeigengruppen für Bezirke und Gemeinden im Umland." },
    ],
  },
  proofTitle: "Veröffentlichte Ergebnisse (US-Kampagnen)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: PROCESS,
  compare: COMPARE,
  guide: [
    {
      id: "hamburg-auftraege",
      title: "Welche Aufträge in Hamburg gefragt sind",
      body: [
        "Hamburg und Norddeutschland sind windreicher als der Süden, und Herbst- und Winterstürme sorgen regelmäßig für gelöste Ziegel, beschädigte Ortgänge und undichte Anschlüsse. Dazu kommt viel Regen, der kleine Schäden schnell sichtbar macht.",
        "Der Gebäudebestand ist gemischt: Rotklinkerhäuser aus den 1920er Jahren, Mehrfamilienhäuser mit Flachdächern, Einfamilienhäuser in den Außenbezirken und im Umland auch Reetdächer, die besondere Fachbetriebe brauchen. Getrennte Angebote für Flachdach, Steildach und Sturmschäden wirken besser als eine allgemeine Anzeige.",
      ],
    },
    {
      id: "hamburg-plan",
      title: "Ein einfacher Jahresplan für Hamburg",
      body: ["Das Angebot folgt dem Wetter."],
      table: {
        head: ["Zeitraum", "Hauptangebot", "Warum"],
        rows: [
          ["Herbst und Winter", "Sturmschäden und Reparaturen", "Stürme und Dauerregen"],
          ["Frühjahr", "Dachsanierung und Flachdach", "Hausbesitzer planen größere Arbeiten"],
          ["Sommer", "Neueindeckung und Dämmung", "Bestes Wetter für Sanierungen"],
        ],
      },
    },
    {
      id: "hamburg-ergebnisse",
      title: "Unsere Ergebnisse bisher",
      body: ["Unsere veröffentlichten Fallstudien stammen aus US-Kampagnen, etwa [111.200 $ Umsatz in 31 Tagen für einen Betrieb in Florida](/case-studies/florida-roofer-111k-31-days) (Englisch). Diese Zahlen sind keine Prognose für Hamburg. Den Ansatz für Deutschland finden Sie unter [Marketing für Dachdecker](/de)."],
    },
  ],
  faqs: [
    { q: "Welche Gebiete in und um Hamburg können Sie ansprechen?", a: "Alle Hamburger Bezirke und die Gemeinden im Umland, die Ihre Kolonnen anfahren. Jedes Gebiet kann eine eigene Anzeigengruppe bekommen, damit Sie sehen, woher Termine und Aufträge kommen, und das Budget dorthin lenken können." },
    { q: "Wann sollten Hamburger Dachdecker für Sturmschäden werben?", a: "Vor allem im Herbst und Winter, wenn Stürme am häufigsten sind. Die Kampagne sollte vorbereitet sein und nach einem Sturm sofort in den betroffenen Gebieten starten." },
    { q: "Lohnen sich Anzeigen für Flachdächer?", a: "In Hamburg oft ja, weil viele Mehrfamilienhäuser, Anbauten und Garagen Flachdächer haben. Ein eigenes Angebot für Flachdachabdichtung spricht Eigentümer und Verwaltungen gezielter an als eine allgemeine Dachdecker-Anzeige." },
    { q: "Gibt es Fallstudien aus Hamburg?", a: "Noch nicht. Alle veröffentlichten Fallstudien stammen aus US-Kampagnen und sind auf Englisch. Sie zeigen, was das System in den USA erreicht hat, sind aber keine Prognose für Hamburg." },
    { q: "Arbeiten Sie auch mit Reetdachbetrieben?", a: "Das System funktioniert für jeden Fachbetrieb mit einem klaren Angebot. Reetdächer sind eine Spezialisierung mit eigener Zielgruppe im Umland, deshalb würden wir dafür eine eigene Kampagne mit eigenen Bildern aufbauen." },
  ],
  related: [
    { href: "/de", label: "Marketing für Dachdecker", text: "Der Ansatz für Deutschland" },
    { href: "/de/berlin", label: "Dachdecker Berlin", text: "Altbau und Flachdach" },
    { href: "/de/muenchen", label: "Dachdecker München", text: "Hagel und Sanierung" },
    { href: "/international", label: "Alle Märkte (Englisch)", text: "UK, Australien, Kanada, VAE" },
  ],
  updated: UPDATED,
  formTitle: "Kostenlose Analyse für Hamburg",
};

export const deCountry = { hub: deHub, cities: [berlin, muenchen, hamburg] } as const;
