import type { NewsletterLocale } from './token';

interface Texts {
  subject: string;
  mail: string;
  mailIgnore: string;
  button: string;
  title: string;
  ask: string;
  done: string;
  invalid: string;
  error: string;
}

export const texts: Record<NewsletterLocale, Texts> = {
  de: {
    subject: 'Bitte bestätige deine Newsletter-Anmeldung',
    mail: 'Du möchtest den Newsletter von Tobias Oberrauch erhalten. Bitte bestätige das über diesen Link. Er gilt 48 Stunden.',
    mailIgnore: 'Wenn du dich nicht angemeldet hast, ignoriere diese Mail. Dann wirst du nicht eingetragen.',
    button: 'Anmeldung bestätigen',
    title: 'Newsletter',
    ask: 'Noch ein Klick, dann bist du angemeldet.',
    done: 'Danke, deine Anmeldung ist bestätigt.',
    invalid: 'Dieser Link ist ungültig oder abgelaufen. Bitte melde dich noch einmal an.',
    error: 'Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.',
  },
  en: {
    subject: 'Please confirm your newsletter subscription',
    mail: "You asked to receive Tobias Oberrauch's newsletter. Please confirm using this link. It is valid for 48 hours.",
    mailIgnore: 'If you did not sign up, ignore this email and you will not be added.',
    button: 'Confirm subscription',
    title: 'Newsletter',
    ask: 'One more click and you are subscribed.',
    done: 'Thank you, your subscription is confirmed.',
    invalid: 'This link is invalid or has expired. Please sign up again.',
    error: 'That did not work just now. Please try again later.',
  },
  la: {
    subject: 'Quaeso subscriptionem tuam confirma',
    mail: 'Epistulam Tobiae Oberrauch accipere vis. Quaeso hoc nexu confirma, qui duodequinquaginta horas valet.',
    mailIgnore: 'Si non subscripsisti, hanc epistulam neglege; nomen tuum non inscribetur.',
    button: 'Subscriptionem confirmare',
    title: 'Epistula',
    ask: 'Preme semel, et subscriptus eris.',
    done: 'Gratias tibi ago. Subscriptio tua confirmata est.',
    invalid: 'Hic nexus non valet aut tempus eius exiit. Quaeso iterum subscribe.',
    error: 'Aliquid male evenit. Postea iterum tenta.',
  },
  grc: {
    subject: 'Βεβαίωσον τὴν ἐγγραφήν σου',
    mail: 'Τὴν ἐπιστολὴν τοῦ Τοβίου Ὀβερράουχ λαμβάνειν βούλῃ. Βεβαίωσον διὰ τούτου τοῦ συνδέσμου ἐντὸς δύο ἡμερῶν.',
    mailIgnore: 'Εἰ μὴ ἐνεγράψω, ἀμέλει ταύτης τῆς ἐπιστολῆς.',
    button: 'Βεβαιοῦν τὴν ἐγγραφήν',
    title: 'Ἐπιστολή',
    ask: 'Ἅπαξ ἔτι πίεσον, καὶ ἐγγεγραμμένος ἔσῃ.',
    done: 'Χάριν σοι ἔχω. Ἡ ἐγγραφή σου βεβαία ἐστίν.',
    invalid: 'Οὗτος ὁ σύνδεσμος οὐκέτι ἰσχύει. Αὖθις ἐγγράφου.',
    error: 'Σφάλμα τι ἐγένετο. Ὕστερον αὖθις πείρασον.',
  },
};
