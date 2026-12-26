import type { Locale } from './config';

/** Die Pharma-Seite gibt es auf Deutsch und Englisch; Latein und Griechisch verweisen auf Englisch. */
export type PharmaLocale = 'de' | 'en';
export const pharmaPath = (locale: Locale): string => (locale === 'de' ? '/de/pharma/' : '/en/pharma/');

export const pharmaTeaser: Record<Locale, { badge: string; title: string; teaser: string }> = {
  de: { badge: 'Schwerpunkt', title: 'Pharma', teaser: 'KI und Daten für klinische Entwicklung und Zulassung: aus öffentlichen Quellen, mit Beleg für jede Aussage.' },
  en: { badge: 'Focus', title: 'Pharma', teaser: 'AI and data for clinical development and regulatory affairs: built on public sources, with evidence for every statement.' },
  la: { badge: 'Argumentum praecipuum', title: 'Res medicamentaria', teaser: 'Intellegentia artificialis et data ad medicamenta exploranda et probanda: ex fontibus publicis, cum testimonio cuiusque sententiae.' },
  grc: { badge: 'Θέμα πρῶτον', title: 'Φαρμακευτική', teaser: 'Τεχνητὴ νόησις καὶ δεδομένα περὶ τῆς τῶν φαρμάκων δοκιμασίας· ἐκ πηγῶν δημοσίων, μετὰ τεκμηρίου ἑκάστου λόγου.' },
};

interface PharmaPage {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  helpHeading: string;
  help: { title: string; body: string }[];
  experienceHeading: string;
  experience: string;
  studyBadge: string;
  studyHeading: string;
  studyQuestion: string;
  dataHeading: string;
  data: { name: string; href: string; body: string }[];
  methodHeading: string;
  method: { title: string; body: string }[];
  resultHeading: string;
  results: string[];
  limitsHeading: string;
  limits: string;
  newsletterTitle: string;
  newsletterBody: string;
  contact: string;
}

export const pharma: Record<PharmaLocale, PharmaPage> = {
  de: {
    title: 'KI und Daten für die Pharmaindustrie',
    description: 'Tobias Oberrauch, Experte für KI und Daten in der Pharmaindustrie: Studien- und Zulassungsdaten nachvollziehbar auswerten.',
    eyebrow: 'Schwerpunkt Pharma',
    lead: 'Viele Hinweise auf Verzögerungen und Zulassungsrisiken stehen in öffentlichen Studienregistern und Bewertungsberichten. Als Experte für KI und Daten mache ich sie für Entwicklung und Regulatory Affairs auswertbar, mit Quelle für jede Aussage.',
    helpHeading: 'Wobei ich unterstütze',
    help: [
      { title: 'Öffentliche Daten erschließen', body: 'Studieneinträge und Bewertungsberichte werden zu vergleichbaren Datenpunkten: Indikation, Endpunkt, Einschlusskriterien, Laufzeit, Einwand der Behörde.' },
      { title: 'Risiken früher erkennen', body: 'Welche Merkmale eines Studiendesigns gingen in der Vergangenheit mit Verzögerungen oder Nachfragen einher? Die Antwort hilft, das eigene Protokoll gezielt zu prüfen.' },
      { title: 'KI im regulierten Umfeld einsetzen', body: 'Nachvollziehbare Architektur, geprüfte Ergebnisse und klare Verantwortung, damit Fachabteilung, Qualitätssicherung und IT dieselbe Grundlage haben.' },
    ],
    experienceHeading: 'Erfahrung',
    experience: 'Projekterfahrung im GxP-Reporting für ein Pharmaunternehmen. Dazu rund 40 KI-Machbarkeitsnachweise in großen Unternehmen und über 25 Jahre in der IT.',
    studyBadge: 'Fallstudie in Vorbereitung',
    studyHeading: 'Versteckte Zeitfresser in Phase II und III',
    studyQuestion: 'Welche Verzögerungen und Einwände der EMA hätten sich in öffentlichen Daten früh abgezeichnet? Die Fallstudie untersucht das für eine abgegrenzte Indikation. Ergebnisse liegen noch nicht vor.',
    dataHeading: 'Geplante Datenbasis',
    data: [
      { name: 'ClinicalTrials.gov', href: 'https://clinicaltrials.gov/', body: '150 bis 250 abgeschlossene oder abgebrochene Studien der Phasen II und III: Kriterien, Endpunkte, geplante und tatsächliche Laufzeiten.' },
      { name: 'EMA-Bewertungsberichte (EPAR)', href: 'https://www.ema.europa.eu/en/medicines', body: '30 bis 50 zugehörige Berichte, auch zu abgelehnten und zurückgezogenen Anträgen.' },
    ],
    methodHeading: 'Vorgehen',
    method: [
      { title: 'Strukturieren', body: 'Dokumente werden in ein festes Fachmodell überführt, statt sie nur einem Sprachmodell zu übergeben.' },
      { title: 'Belegen', body: 'Jeder Datenpunkt bleibt mit NCT-Nummer oder Seitenzahl im Bericht verknüpft.' },
      { title: 'Auswerten', body: 'Statistische Verfahren zeigen, welche Merkmale mit Verzögerungen zusammenhängen.' },
      { title: 'Fachlich prüfen', body: 'Eine festgelegte Stichprobe wird pharmazeutisch geprüft. Die Trefferquote wird veröffentlicht, auch wenn sie unbequem ist.' },
    ],
    resultHeading: 'Was veröffentlicht wird',
    results: [
      'Die häufigsten Verzögerungstreiber in der gewählten Indikation',
      'Lücken im Studiendesign, die später als Einwand der EMA auftauchten',
      'Der gemessene Aufwand im Vergleich zur manuellen Auswertung',
    ],
    limitsHeading: 'Grenzen',
    limits: 'Öffentliche Daten zeigen Zusammenhänge, keine Ursachen. Die Auswertung ersetzt weder regulatorische Beratung noch die Entscheidung einer Behörde.',
    newsletterTitle: 'Pharma im Newsletter',
    newsletterBody: 'Die Fallstudie und weitere Auswertungen zu Studien- und Zulassungsdaten kommen zuerst per Mail.',
    contact: 'Über eine konkrete Frage sprechen',
  },
  en: {
    title: 'AI and data for the pharmaceutical industry',
    description: 'Tobias Oberrauch, expert in AI and data for the pharmaceutical industry: traceable analysis of trial and approval data.',
    eyebrow: 'Focus: pharma',
    lead: 'Many signs of delays and approval risks sit in public trial registries and assessment reports. As an expert in AI and data, I make them usable for development and regulatory affairs, with a source for every statement.',
    helpHeading: 'How I help',
    help: [
      { title: 'Unlock public data', body: 'Trial records and assessment reports become comparable data points: indication, endpoint, inclusion criteria, duration, regulator objection.' },
      { title: 'Spot risks earlier', body: 'Which features of a trial design went along with delays or questions in the past? The answer helps you review your own protocol where it matters.' },
      { title: 'Use AI in a regulated setting', body: 'Traceable architecture, verified results and clear responsibility, so that business, quality assurance and IT work from the same basis.' },
    ],
    experienceHeading: 'Experience',
    experience: 'Project experience in GxP reporting for a pharmaceutical company, plus around 40 AI proofs of concept in large enterprises and more than 25 years in IT.',
    studyBadge: 'Case study in preparation',
    studyHeading: 'Hidden time sinks in phase II and III',
    studyQuestion: 'Which delays and EMA objections could have been seen early in public data? The case study examines this for one defined indication. There are no results yet.',
    dataHeading: 'Planned data',
    data: [
      { name: 'ClinicalTrials.gov', href: 'https://clinicaltrials.gov/', body: '150 to 250 completed or terminated phase II and III trials: criteria, endpoints, planned and actual duration.' },
      { name: 'EMA assessment reports (EPAR)', href: 'https://www.ema.europa.eu/en/medicines', body: '30 to 50 related reports, including refused and withdrawn applications.' },
    ],
    methodHeading: 'Method',
    method: [
      { title: 'Structure', body: 'Documents are mapped to a fixed domain model instead of simply being handed to a language model.' },
      { title: 'Evidence', body: 'Every data point stays linked to its NCT number or the page in the report.' },
      { title: 'Analyse', body: 'Statistical methods show which features are associated with delays.' },
      { title: 'Expert review', body: 'A defined sample is reviewed by a pharmaceutical expert. The accuracy rate will be published, even if it is uncomfortable.' },
    ],
    resultHeading: 'What will be published',
    results: [
      'The most frequent drivers of delay in the chosen indication',
      'Gaps in trial design that later appeared as EMA objections',
      'The measured effort compared with manual analysis',
    ],
    limitsHeading: 'Limits',
    limits: 'Public data shows associations, not causes. The analysis replaces neither regulatory advice nor the decision of an authority.',
    newsletterTitle: 'Pharma in the newsletter',
    newsletterBody: 'The case study and further analyses of trial and approval data arrive by email first.',
    contact: 'Discuss a specific question',
  },
};
