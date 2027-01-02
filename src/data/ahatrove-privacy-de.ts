import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const DE_UI: AhatrovePolicyUi = {
  title: 'Datenschutzerklärung für AhaTrove',
  description:
    'Wie AhaTrove Kinderprofile, Lesefortschritt, Notizen und Backups lokal speichert – ohne Konten, Werbung oder Tracking. Netz nur für diese Seite und App-Updates.',
  h1: 'Datenschutzerklärung für AhaTrove',
  eyebrow: 'AhaTrove · Datenschutz',
  lede: 'Wie AhaTrove Kinderprofile, Lesefortschritt, Journale und Elternkontrollen lokal speichert und welche begrenzten Netzwerkfunktionen für diese Richtlinienseite und Store-Updates genutzt werden.',
  meta: 'Gültig ab: 2. Januar 2027 · Version 1.1 · Gilt für AhaTrove 2.3.0 für Android und Windows 10/11',
  notice: `<strong>Auf einen Blick.</strong> AhaTrove ist eine lokal arbeitende Lese- und Entdeckungsbibliothek für Familien. Kinderprofile, Lesefortschritt, Journalnotizen, Quizergebnisse, Einstellungen und Elternkontrollen bleiben im app-privaten Speicher Ihres Geräts. Es gibt keine Konten, keine Werbung, keine Analysen und keine Tracking-SDKs. Die App nutzt das Internet nur, um diese Datenschutzerklärung auf Anforderung anzuzeigen und – bei Installation aus einem Store – um Google Play bzw. den Microsoft Store App-Updates abwickeln zu lassen. Eltern können jederzeit Profile oder alle Familiendaten löschen.`,
  home: 'Startseite',
  privacy: 'Datenschutz',
  current: 'Datenschutzerklärung für AhaTrove',
  breadcrumbAria: 'Navigationspfad',
  tocTitle: 'Auf dieser Seite',
  languageLabel: 'Sprache',
  printNote: 'Beim Drucken bleibt der vollständige Richtlinientext erhalten.',
  morePolicies: `<strong>Weitere Richtlinien.</strong> Durchsuchen Sie das <a href="/privacy/apps">Verzeichnis der App-Datenschutzerklärungen</a> für alle Richtlinien von TinkerFern- und XingZhuang-Apps oder lesen Sie die <a href="/privacy">Datenschutzerklärung der TinkerFern-Website</a>.`,
  allPolicies: 'Alle Datenschutzerklärungen der Apps',
};

export const DE_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Einleitung und Anwendungsbereich',
    html: p(
      `AhaTrove ist eine lokal arbeitende Entdeckungs- und Lesebibliothek für Kinder auf Android und Windows. Ein Elternteil oder Erziehungsberechtigter legt lokale Kinderprofile an, wählt altersgerechte Inhalte und Routinen aus, und das Kind liest kuratierte Wissenspakete, absolviert kurze Aktivitäten und führt ein privates Journal. Diese Datenschutzerklärung erläutert, was AhaTrove auf Ihrem Gerät speichert, wann die App eine Netzwerkverbindung nutzt und welche Wahlmöglichkeiten Eltern in Bezug auf Familiendaten haben.`,
      `AhaTrove wird von <strong>${SITE.legalName}</strong> unter der Marke TinkerFern veröffentlicht. Diese Richtlinie gilt für die AhaTrove-Anwendung Version 2.3.0 auf Android und Windows 10/11. Sie ist unabhängig von der TinkerFern-Website; Besuche der Website und das Hosting dieser Richtlinienseite werden von der <a href="/privacy">Datenschutzerklärung der TinkerFern-Website</a> abgedeckt.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Kennzeichnung der Anwendung und des Herausgebers',
    html: table(
      'Kennzeichnung der AhaTrove-Anwendung und des Herausgebers',
      ['Angabe', 'Details'],
      [
        ['Anwendung', 'AhaTrove &mdash; lokal arbeitende Entdeckungs- und Lesebibliothek für Kinder'],
        ['Anwendungs-ID (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Abgedeckte Version', '2.3.0'],
        ['Plattformen', 'Android und Windows 10/11 Desktop'],
        ['Herausgeber', SITE.legalName],
        [
          'Website, die diese Richtlinie hostet',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Datenschutzkontakt', mail],
        ['Gültig ab', '2. Januar 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Auf Ihrem Gerät gespeicherte Informationen',
    html:
      p(
        `Alle unten aufgeführten Informationen werden lokal im app-privaten Speicher auf dem Gerät gespeichert (eine lokale SQLite-Datenbank und private Dateien). AhaTrove verfügt über keine Benutzerkonten, keine Cloud-Synchronisierung, kein Backend des Herausgebers, keine Werbung und keine Analysen.`,
      ) +
      table(
        'Von AhaTrove gespeicherte Informationen',
        ['Daten', 'Verwendung', 'Verlässt das Gerät?'],
        [
          [
            'Anzeigename des Kindes (von den Eltern gewählt), Altersgruppe (7&ndash;9 oder 10&ndash;12), Leseniveau und Interessen',
            'Gespeichert in der lokalen SQLite-Datenbank für Begrüßungen, Profilwechsel und die Auswahl altersgerechter Inhalte.',
            'Nein',
          ],
          [
            'Profilbezogene Einstellungen und Elternkontrollen',
            'Schriftgröße, Zeilenabstand, Nachtlesen, Vorlesestimme, Vokabelhinweise, reduzierte Bewegung, Avatarfarbe, erlaubte Inhalte und Routineeinstellungen werden lokal gespeichert.',
            'Nein',
          ],
          [
            'Lesefortschritt, gespeicherte Artikel, Journalnotizen und Quizergebnisse',
            'Fortsetzungspunkte, gespeicherte Bibliothekseinträge, vom Kind verfasste Gedanken und kurze Quiz-Zusammenfassungen werden lokal für das Profil gespeichert.',
            'Nein',
          ],
          [
            'Leseaktivität',
            'Im Vordergrund verbrachte Lesesekunden pro lokalem Tag, die nur für die Leserzusammenfassung der Eltern verwendet werden.',
            'Nein',
          ],
          [
            'Eltern-PIN und Wiederherstellungscode',
            'Es werden nur gesalzene PBKDF2-HMAC-SHA256-Hashes, Salze, Iterationszahlen und Zähler für Fehlversuche gespeichert, niemals die PIN oder der Wiederherstellungscode im Klartext.',
            'Nein',
          ],
          [
            'App-Einstellungen, Status der Zugangssitzung und Geräteeinstellungen',
            'App-Sprache, Nachtthema, Augenkomfort-Erinnerungen, bevorzugter Stimmschlüssel, Sperrfristen und weitere Einstellungen werden lokal gespeichert.',
            'Nein',
          ],
          [
            'Inhaltspakete, Illustrationen, Fotografien und Lernaufzeichnungen',
            'Freigegebene Inhalte und Medien werden lokal gespeichert, damit die Bibliothek offline funktioniert. Metadaten installierter Pakete und Backups bleiben auf dem Gerät.',
            'Nein',
          ],
          [
            'Sicherheits-Snapshots und Backups',
            'Sicherheits-Snapshots vor einer Wiederherstellung werden im app-privaten Speicher aufbewahrt. Exporte und Backups entstehen nur, wenn Eltern sie auswählen.',
            'Nur durch ausdrückliche Aktion der Eltern',
          ],
        ],
      ) +
      p(
        `AhaTrove fragt nicht nach einem genauen Geburtsdatum, einer Wohnadresse, dem Standort, Kontakten, Fotos, Mikrofonaufnahmen, einer Werbe-ID, einer E-Mail-Adresse oder einem Konto. Eltern wählen den Anzeigenamen und sollten echte vollständige Namen vermeiden, wenn sie dies bevorzugen.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Datenschutz für Kinder und Elternkontrollen',
    html: p(
      `AhaTrove ist für die Nutzung in der Familie konzipiert, bei der Eltern oder Erziehungsberechtigte die Kontrolle haben. Profile, Inhaltskontrollen, Routineeinstellungen, Datenexport und -löschung sowie der Link zur Datenschutzerklärung sind hinter einer Elternsperre geschützt, die durch eine Eltern-PIN gesichert ist. Die Nutzung durch das Kind enthält keine Werbung, keine sozialen Funktionen, kein Messaging, keine öffentlichen Profile, keine externen Links im Kindermodus und keine In-App-Käufe.`,
      `Das Vorlesen verwendet die Sprachausgabe-Engine des Betriebssystems des Geräts. AhaTrove zeichnet das Kind nicht auf, erstellt kein Sprachprofil und sendet keine Sprachdaten an den Herausgeber. Eltern entscheiden, ob ein Kinderprofil existiert, was es lesen darf und wann optionale Erinnerungen erscheinen. AhaTrove erhebt wissentlich keine personenbezogenen Daten von Kindern für den Herausgeber, da Familiendaten nur auf dem Gerät gespeichert und nicht an den Herausgeber übertragen werden.`,
      `Wenn Sie Elternteil oder Erziehungsberechtigter sind und Fragen zu den Daten eines Kindes haben, kontaktieren Sie uns über Abschnitt 15. Da wir keine Serverkopie der Familiendaten besitzen, können Sie diese direkt in der App einsehen, exportieren oder löschen.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Lokale Speicherung, Offline-Nutzung und Netzwerkaktivität',
    html: p(
      `AhaTrove ist von Grund auf offline konzipiert. Bibliothek, Suche, Journal, Quiz, Entdeckungserlebnisse und Elternfunktionen funktionieren bei deaktiviertem Netzwerk und benötigen keine Verbindung. Die App enthält keinen vom Herausgeber betriebenen Server, kein Analyse-SDK, kein Absturzberichts-SDK und kein Werbe-SDK.`,
      `Um diese Datenschutzerklärung in der App anzuzeigen, deklariert die Android-Version die Standardberechtigung <code>INTERNET</code>. Diese Berechtigung wird ausschließlich verwendet, wenn ein Elternteil den Punkt Datenschutzerklärung im PIN-geschützten Elternbereich öffnet, der diese Richtlinienseite von <code>www.tinkerfern.work</code> in einem eingebetteten WebView lädt. Der WebView ist auf TinkerFern-Seiten beschränkt; die App sendet keine Kinderprofile, Journale, Lesefortschritte, Backups oder andere Familiendaten an die Website oder an den Herausgeber. Beim App-Start oder während der Leseaktivitäten des Kindes werden keine Netzwerkanfragen gestellt.`,
      `Beim Laden der Richtlinienseite erhalten der Hosting-Anbieter (Vercel) und TinkerFern übliche Anfrage-Metadaten wie IP-Adresse, Browser- oder App-User-Agent, angefragte URL und Zeitstempel, wie in der <a href="/privacy">Datenschutzerklärung der TinkerFern-Website</a> beschrieben. Diese Seite lädt keine Werbe- oder Tracking-Skripte von Drittanbietern. Unter Windows wird dieselbe Seite mit der Microsoft Edge WebView2-Runtime angezeigt, die übliche Anfrage-Metadaten gemäß Microsofts Datenschutzerklärung verarbeitet.`,
      `Inhaltspakete und Backups werden nur über die Dateiauswahl des Betriebssystems importiert oder gespeichert. AhaTrove prüft importierte Inhaltspakete und Backups vor der Verwendung und lehnt unsichere Archivpfade ab.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. App-Verteilung und Store-Updates',
    html: p(
      `Wird AhaTrove aus Google Play installiert, enthält die App die Google Play In-App-Updates (Play Core), damit Eltern über Google Play nach verfügbaren Updates suchen und diese installieren können. Verfügbarkeit, Download, Installation und zugehörige Diagnosedaten von Updates werden von Google Play und den Google Play-Diensten gemäß <a href="https://policies.google.com/privacy">Googles Datenschutzerklärung</a> verarbeitet. Die App sendet für Update-Prüfungen keine Familiendaten, Kinderprofile oder Journale an Google. Wird AhaTrove aus dem Microsoft Store oder als signiertes Desktop-Paket installiert, werden Updates vom Microsoft Store oder vom Paketinstallationsprogramm des Betriebssystems gemäß Microsofts Datenschutzerklärung verwaltet. Versionen für die Direktinstallation aktualisieren sich nicht stillschweigend selbst.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Vorlesen und Text-to-Speech',
    html: p(
      `Das Vorlesen sendet den zum Lesen ausgewählten Artikeltext an die Text-to-Speech-Engine des Betriebssystems des Geräts (Android TextToSpeech oder Windows-Sprachsynthese). Je nach Gerät und installierter, vom Geräteeigentümer ausgewählter Sprach-Engine kann diese den Text lokal verarbeiten oder einen eigenen Sprachdienst nutzen. AhaTrove selbst zeichnet kein Audio auf, führt keine Audiohistorie und lädt keine Sprachdaten zum Herausgeber hoch. Die Verfügbarkeit von Stimmen hängt von den auf dem Gerät installierten Stimmen ab.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Berechtigungen und Gerätefunktionen',
    html: ul(
      `<strong>Internet (Android):</strong> wird nur für das in der App eingebettete WebView zur Anzeige dieser Datenschutzerklärung und für die in Abschnitt 6 beschriebene Google-Play-Update-Funktion verwendet.`,
      `<strong>Benachrichtigungen (Android):</strong> werden nur angefordert, nachdem ein Elternteil die optionale tägliche Leseerinnerung eingeschaltet hat (standardmäßig aus). Erinnerungen werden lokal geplant, ohne Push-Server.`,
      `<strong>Start nach Neustart empfangen (Android):</strong> nur im Manifest deklariert; dient dazu, eine optionale lokale Erinnerung der Eltern nach einem Geräteneustart wiederherzustellen.`,
      `<strong>Vibrieren (Android):</strong> optionales haptisches Feedback für App-Interaktionen und Benachrichtigungen.`,
      `<strong>Abfrage des Text-to-Speech-Dienstes (Android):</strong> nur im Manifest deklariert; dient der Verbindung mit der Sprach-Engine des Geräts für das Vorlesen.`,
      `<strong>Windows:</strong> nutzt Sprach-, Benachrichtigungs- und WebView2-Funktionen des Betriebssystems; es werden keine zusätzlichen App-Berechtigungen angefordert.`,
      `AhaTrove fordert keine Speicherberechtigung und keinen Zugriff auf Kamera, Mikrofon, Standort oder Kontakte an. Dateien werden nur über die Systemdateiauswahl gewählt.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Backups, Exporte und Passphrasen-Verschlüsselung',
    html: p(
      `Ein Elternteil kann Familiendaten an einen selbst gewählten Ort exportieren oder sichern. Backup- und Exportdateien verlassen die App nur, wenn ein Elternteil sie ausdrücklich speichert oder teilt; AhaTrove lädt sie niemals hoch. Eine optionale Verschlüsselung mit Passphrase schützt Backup-Inhalte mit PBKDF2-HMAC-SHA256-Schlüsselableitung und AES-256-GCM. Geht die Passphrase verloren, kann das verschlüsselte Backup weder vom Herausgeber noch von AhaTrove wiederhergestellt werden. AhaTrove betreibt keine Cloud-Kopie Ihrer Familiendaten. Externe Backup- und Exportdateien bleiben unter der Kontrolle der Eltern und sollten sicher aufbewahrt werden.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Aufbewahrung und Löschung',
    html: p(
      `Familiendaten verbleiben im app-privaten Speicher, bis ein Elternteil sie löscht. Im PIN-geschützten Elternbereich können Sie ein einzelnes Kinderprofil, alle Profile oder alle Familiendaten und Einstellungen löschen, einschließlich des Hashes der Eltern-PIN und der Sicherheits-Snapshots in der App. Das Löschen eines Profils entfernt dessen Fortschritt, Journal, gespeicherte Elemente, Quizergebnisse und persönliche Assets. Externe Backup- oder Exportdateien liegen außerhalb der Kontrolle der App und werden durch das Löschen in der App nicht entfernt. Das Deinstallieren von AhaTrove oder das Löschen seines App-Speichers entfernt app-private Daten entsprechend dem Verhalten des Betriebssystems.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Sicherheit',
    html: p(
      `AhaTrove setzt auf app-privaten Speicher, das Gerätekonto, die Bildschirmsperre und die Sandbox des Betriebssystems. Eltern-PINs und Wiederherstellungscodes werden nur als gesalzene PBKDF2-Hashes gespeichert, und die Elternsitzung besteht nur im Arbeitsspeicher mit Inaktivitäts-Timeout und erneuter Sperre beim Wechsel in den Hintergrund. Inhaltspakete und Backups werden vor der Verwendung validiert. AhaTrove schreibt keine Namen von Kindern, Notizen oder sensible Einstellungen in Protokolle oder Absturzberichte. Backups sind nicht verschlüsselt, es sei denn, ein Elternteil legt eine Passphrase fest; schützen Sie Ihr Gerät und gespeicherte Backup-Dateien. Keine Speichermethode ist vollkommen sicher, bewahren Sie daher Ihr Gerät und Ihre Backups sicher auf.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Dienste und Links Dritter',
    html: p(
      `AhaTrove verkauft, vermietet oder teilt keine personenbezogenen Daten und enthält keine SDKs für Werbung, Analysen, Attribution oder Absturzberichte. Die begrenzten Interaktionen mit Dritten sind:`,
      `<strong>Google Play / Google Play-Dienste</strong> für Installation, In-App-Updates und Store-Diagnosen, geregelt durch <a href="https://policies.google.com/privacy">Googles Datenschutzerklärung</a>; <strong>TinkerFern und Vercel</strong> für das Hosting dieser Richtlinienseite, geregelt durch die <a href="/privacy">Datenschutzerklärung der TinkerFern-Website</a>; <strong>Microsoft Store und Microsoft Edge WebView2</strong> unter Windows, geregelt durch <a href="https://privacy.microsoft.com/privacystatement">Microsofts Datenschutzerklärung</a>; und die <strong>Text-to-Speech-Engine</strong> des Geräts.`,
      `Diese Richtlinienseite kann Links zu externen Websites wie den Richtlinienseiten von Google oder Microsoft enthalten. Diese Websites haben eigene Datenschutzpraktiken. AhaTrove öffnet im Kindermodus keine externen Links; das eingebettete WebView bleibt auf TinkerFern-Seiten und Links zu anderen Hosts werden innerhalb der App nicht geladen.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Ihre Wahlmöglichkeiten und Rechte',
    html: p(
      `Eltern und Erziehungsberechtigte können Profildaten jederzeit im Elternbereich einsehen, bearbeiten und löschen, eine portable Kopie exportieren und entscheiden, ob Erinnerungen, Vorlesen und weiterführende Inhalte verfügbar sind. Je nach Wohnort (zum Beispiel nach der DSGVO, dem UK GDPR, CCPA/CPRA, LGPD oder ähnlichen Gesetzen) haben Sie möglicherweise Rechte auf Auskunft, Berichtigung, Löschung, Übertragbarkeit, Einschränkung der Verarbeitung oder Widerspruch gegen die Verarbeitung personenbezogener Daten sowie auf Beschwerde bei einer Aufsichtsbehörde. Da AhaTrove Familiendaten nur auf Ihrem Gerät speichert und der Herausgeber keine Serverkopie besitzt, nehmen Sie diese Möglichkeiten direkt in der App oder durch Deinstallation der App wahr. Der Herausgeber verkauft keine personenbezogenen Daten und teilt sie nicht für kontextübergreifende verhaltensbasierte Werbung.`,
      `Wenn Sie den Support per E-Mail kontaktieren, erhalten wir Ihre E-Mail-Adresse und den Inhalt Ihrer Nachricht, verwenden diese nur zur Beantwortung Ihrer Anfrage und bewahren sie nur so lange auf, wie es erforderlich oder gesetzlich vorgeschrieben ist. Fügen Sie keine persönlichen Details eines Kindes in Support-E-Mails ein.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Änderungen dieser Datenschutzerklärung',
    html: p(
      `Wir können diese Richtlinie aktualisieren, wenn AhaTrove seine Funktionen, Inhaltspakete, Berechtigungen oder die Datenverarbeitung ändert. Die überarbeitete Richtlinie wird auf dieser Seite mit einem neuen Gültigkeitsdatum und einer neuen Versionsnummer veröffentlicht, und der Datenschutz-Link in der App öffnet die aktuelle Version. AhaTrove hat kein Konto und keine Mailingliste, bitte prüfen Sie diese Seite daher regelmäßig.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Kontaktangaben',
    html: p(
      `Bei Datenschutzfragen oder Anfragen zu AhaTrove schreiben Sie an ${mail} oder nutzen Sie die <a href="/contact">Kontaktseite von TinkerFern</a>. Bitte geben Sie den App-Namen und die Plattform an, damit wir präzise antworten können.`,
      `AhaTrove wird unter dem Namen <strong>${SITE.legalName}</strong> veröffentlicht, und diese Richtlinie wird von TinkerFern unter <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a> gehostet. Diese Richtlinie beschreibt die Implementierung von AhaTrove 2.3.0 und stellt keine Rechtsberatung dar.`,
    ),
  },
];
