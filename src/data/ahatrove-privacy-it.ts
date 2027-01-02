import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const IT_UI: AhatrovePolicyUi = {
  title: 'Informativa sulla privacy di AhaTrove',
  description:
    'Come AhaTrove tiene profili, progressi, note e backup in locale senza account, pubblicità o tracciamento; la rete serve per l’informativa e gli aggiornamenti.',
  h1: 'Informativa sulla privacy di AhaTrove',
  eyebrow: 'AhaTrove · Privacy',
  lede: 'Come AhaTrove memorizza localmente profili dei bambini, progressi di lettura, diari e controlli genitoriali, e quali funzioni di rete limitate vengono usate per questa pagina dell’informativa e per gli aggiornamenti dello store.',
  meta: 'Data di entrata in vigore: 2 gennaio 2027 · Versione 1.1 · Si applica ad AhaTrove 2.3.0 per Android e Windows 10/11',
  notice: `<strong>In sintesi.</strong> AhaTrove è una biblioteca di lettura e scoperta local-first per le famiglie. I profili dei bambini, i progressi di lettura, le note del diario, i risultati dei quiz, le preferenze e i controlli genitoriali restano nell&rsquo;archivio privato dell&rsquo;app sul dispositivo. Non ci sono account, pubblicità, analisi o SDK di tracciamento. L&rsquo;app usa Internet solo per mostrare questa informativa su richiesta e, se installata da uno store, per lasciare che Google Play o Microsoft Store gestiscano gli aggiornamenti dell&rsquo;app. Un genitore può eliminare i profili o tutti i dati della famiglia in qualsiasi momento.`,
  home: 'Home',
  privacy: 'Privacy',
  current: 'Informativa sulla privacy di AhaTrove',
  breadcrumbAria: 'Percorso di navigazione',
  tocTitle: 'In questa pagina',
  languageLabel: 'Lingua',
  printNote: 'La stampa mantiene l’intero testo dell’informativa.',
  morePolicies: `<strong>Altre informative.</strong> Consulta l&rsquo;<a href="/privacy/apps">elenco delle informative privacy delle app</a> per tutte le app TinkerFern e XingZhuang, oppure leggi l&rsquo;<a href="/privacy">informativa sulla privacy del sito TinkerFern</a>.`,
  allPolicies: 'Tutte le informative sulla privacy delle app',
};

export const IT_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Introduzione e ambito',
    html: p(
      `AhaTrove è una biblioteca locale di scoperta e lettura per bambini per Android e Windows. Un genitore o tutore crea profili locali per i bambini, sceglie contenuti e routine adatti all&rsquo;età, e il bambino legge raccolte di conoscenze curate, completa brevi attività e tiene un diario privato. La presente informativa sulla privacy spiega cosa memorizza AhaTrove sul dispositivo, quando l&rsquo;app utilizza una connessione di rete e quali scelte hanno i genitori sui dati della famiglia.`,
      `AhaTrove è pubblicata da <strong>${SITE.legalName}</strong> con il marchio TinkerFern. La presente informativa si applica alla versione 2.3.0 dell&rsquo;applicazione AhaTrove per Android e Windows 10/11. È distinta dal sito TinkerFern; le visite al sito e l&rsquo;hosting di questa pagina dell&rsquo;informativa sono coperti dall&rsquo;<a href="/privacy">informativa sulla privacy del sito TinkerFern</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Identificazione dell’applicazione e dell’editore',
    html: table(
      'Identificazione dell’applicazione AhaTrove e dell’editore',
      ['Voce', 'Dettagli'],
      [
        ['Applicazione', 'AhaTrove &mdash; biblioteca locale di scoperta e lettura per bambini'],
        ['ID applicazione (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Versione coperta', '2.3.0'],
        ['Piattaforme', 'Android e Windows 10/11 desktop'],
        ['Editore', SITE.legalName],
        [
          'Sito che ospita questa informativa',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Contatto privacy', mail],
        ['Data di entrata in vigore', '2 gennaio 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Informazioni che AhaTrove memorizza sul dispositivo',
    html:
      p(
        `Tutte le informazioni riportate di seguito sono memorizzate localmente nell&rsquo;archivio privato dell&rsquo;app sul dispositivo (un database SQLite locale e file privati). AhaTrove non dispone di account utente, sincronizzazione cloud, backend dell&rsquo;editore, pubblicità o analisi.`,
      ) +
      table(
        'Informazioni memorizzate da AhaTrove',
        ['Dati', 'Come vengono usati', 'Escono dal dispositivo?'],
        [
          [
            'Nome visualizzato del bambino (scelto dal genitore), fascia d’età (7&ndash;9 o 10&ndash;12), livello di lettura e interessi',
            'Memorizzati nel database SQLite locale per i saluti, il cambio di profilo e la selezione di contenuti adatti all&rsquo;età.',
            'No',
          ],
          [
            'Preferenze per profilo e controlli genitoriali',
            'Dimensione del testo, interlinea, lettura notturna, voce di lettura ad alta voce, suggerimenti di vocabolario, movimento ridotto, colore dell&rsquo;avatar, contenuti consentiti e impostazioni delle routine memorizzati localmente.',
            'No',
          ],
          [
            'Progressi di lettura, articoli salvati, note del diario e risultati dei quiz',
            'Punti di ripresa, voci salvate della biblioteca, riflessioni scritte dal bambino e brevi riepiloghi dei quiz memorizzati localmente per il profilo.',
            'No',
          ],
          [
            'Attività di lettura',
            'Secondi di lettura in primo piano per giorno locale, usati solo per il riepilogo di lettura dei genitori.',
            'No',
          ],
          [
            'PIN genitoriale e codice di recupero',
            'Vengono memorizzati solo hash salati PBKDF2-HMAC-SHA256, salt, conteggi di iterazioni e contatori dei tentativi falliti, mai il PIN o il codice di recupero in chiaro.',
            'No',
          ],
          [
            'Preferenze dell’app, stato della sessione genitoriale e impostazioni del dispositivo',
            'Lingua dell&rsquo;app, tema notturno, promemoria di comfort visivo, chiave della voce preferita, scadenze di blocco e altre impostazioni memorizzate localmente.',
            'No',
          ],
          [
            'Pacchetti di contenuti, illustrazioni, fotografie e registrazioni didattiche',
            'I contenuti e i media approvati sono memorizzati localmente affinché la biblioteca funzioni offline. I metadati dei pacchetti installati e i backup restano sul dispositivo.',
            'No',
          ],
          [
            'Istantanee di sicurezza e backup',
            'Le istantanee di sicurezza precedenti a un ripristino sono conservate nell&rsquo;archivio privato dell&rsquo;app. Esportazioni e backup vengono creati solo quando un genitore li sceglie.',
            'Solo su azione esplicita del genitore',
          ],
        ],
      ) +
      p(
        `AhaTrove non chiede una data di nascita esatta, l&rsquo;indirizzo di casa, la posizione, i contatti, le foto, registrazioni del microfono, l&rsquo;identificatore pubblicitario, l&rsquo;indirizzo e-mail o un account. I genitori scelgono il nome visualizzato e dovrebbero evitare nomi completi reali se preferiscono.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Privacy dei bambini e controlli genitoriali',
    html: p(
      `AhaTrove è progettata per un uso familiare con il controllo di un genitore o tutore. Profili, controlli dei contenuti, impostazioni delle routine, esportazione ed eliminazione dei dati e il link all&rsquo;informativa sulla privacy sono protetti da un blocco genitoriale con PIN. L&rsquo;esperienza del bambino non contiene pubblicità, funzioni social, messaggistica, profili pubblici, link esterni in modalità bambino né acquisti in-app.`,
      `La lettura ad alta voce utilizza il motore vocale del sistema operativo del dispositivo. AhaTrove non registra il bambino, non crea profili vocali e non invia dati vocali all&rsquo;editore. I genitori possono scegliere se esiste un profilo del bambino, cosa può leggere e quando compaiono promemoria facoltativi. AhaTrove non raccoglie consapevolmente informazioni personali da bambini per conto dell&rsquo;editore, perché i dati della famiglia sono memorizzati solo sul dispositivo e non vengono trasmessi all&rsquo;editore.`,
      `Se sei un genitore o tutore e hai domande sui dati di un bambino, contattaci usando la sezione 15. Poiché non conserviamo alcuna copia server dei dati della famiglia, puoi consultarli, esportarli o eliminarli direttamente nell&rsquo;app.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Archiviazione locale, uso offline e attività di rete',
    html: p(
      `AhaTrove è progettata per funzionare offline. La biblioteca, la ricerca, il diario, i quiz, le esperienze di scoperta e le funzioni per i genitori funzionano con la rete disattivata e non richiedono una connessione. L&rsquo;app non contiene alcun server gestito dall&rsquo;editore, SDK di analisi, SDK di segnalazione degli arresti anomali né SDK pubblicitari.`,
      `Per mostrare questa informativa sulla privacy nell&rsquo;app, la build Android dichiara l&rsquo;autorizzazione standard <code>INTERNET</code>. Questa autorizzazione è utilizzata esclusivamente quando un genitore apre la voce Informativa sulla privacy nell&rsquo;Area genitori protetta da PIN, che carica questa pagina dell&rsquo;informativa da <code>www.tinkerfern.work</code> in una WebView integrata. La WebView è limitata alle pagine TinkerFern; l&rsquo;app non invia profili dei bambini, diari, progressi di lettura, backup o altri dati della famiglia al sito o all&rsquo;editore. All&rsquo;avvio dell&rsquo;app o durante le attività di lettura del bambino non viene effettuata alcuna richiesta di rete.`,
      `Quando la pagina dell&rsquo;informativa viene caricata, il fornitore di hosting (Vercel) e TinkerFern ricevono metadati standard della richiesta come indirizzo IP, user agent del browser o dell&rsquo;app, URL richiesto e data/ora, come descritto nell&rsquo;<a href="/privacy">informativa sulla privacy del sito TinkerFern</a>. Questa pagina non carica script pubblicitari o di tracciamento di terze parti. Su Windows la stessa pagina viene visualizzata usando il runtime Microsoft Edge WebView2, che tratta i metadati standard della richiesta secondo l&rsquo;informativa sulla privacy di Microsoft.`,
      `I pacchetti di contenuti e i backup vengono importati o salvati solo tramite il selettore di file del sistema operativo. AhaTrove convalida i pacchetti di contenuti e i backup importati prima dell&rsquo;uso e rifiuta percorsi di archivio non sicuri.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. Distribuzione dell’app e aggiornamenti dello store',
    html: p(
      `Quando AhaTrove è installata da Google Play, l&rsquo;app include Google Play In-App Updates (Play Core) per consentire a un genitore di verificare e installare gli aggiornamenti disponibili tramite Google Play. Disponibilità, download, installazione e diagnostica associata degli aggiornamenti sono gestiti da Google Play e dai servizi di Google Play secondo l&rsquo;<a href="https://policies.google.com/privacy">informativa sulla privacy di Google</a>. L&rsquo;app non invia a Google dati della famiglia, profili dei bambini o diari per la verifica degli aggiornamenti. Quando AhaTrove è installata da Microsoft Store o come pacchetto desktop firmato, gli aggiornamenti sono gestiti da Microsoft Store o dal programma di installazione dei pacchetti del sistema operativo secondo l&rsquo;informativa sulla privacy di Microsoft. Le build installate direttamente non si aggiornano in modo silenzioso.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Lettura ad alta voce e sintesi vocale',
    html: p(
      `La lettura ad alta voce invia il testo dell&rsquo;articolo selezionato per la lettura al motore di sintesi vocale del sistema operativo del dispositivo (Android TextToSpeech o sintesi vocale di Windows). A seconda del dispositivo e del motore vocale installato scelto dal proprietario del dispositivo, tale motore può elaborare il testo localmente o utilizzare un proprio servizio vocale. AhaTrove stessa non registra audio, non conserva una cronologia audio e non carica dati vocali presso l&rsquo;editore. La disponibilità delle voci dipende dalle voci installate sul dispositivo.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Autorizzazioni e funzioni del dispositivo',
    html: ul(
      `<strong>Internet (Android):</strong> usata solo per la WebView integrata nell&rsquo;app che mostra questa pagina dell&rsquo;informativa sulla privacy e per la funzione di aggiornamento di Google Play descritta nella sezione 6.`,
      `<strong>Notifiche (Android):</strong> richieste solo dopo che un genitore attiva il promemoria di lettura quotidiano facoltativo (disattivato per impostazione predefinita). I promemoria sono pianificati localmente, senza server push.`,
      `<strong>Ricevi avvio completato (Android):</strong> solo nel manifest, usata per ripristinare un promemoria locale facoltativo del genitore dopo il riavvio del dispositivo.`,
      `<strong>Vibrazione (Android):</strong> feedback aptico facoltativo per le interazioni con l&rsquo;app e le notifiche.`,
      `<strong>Interrogazione del servizio di sintesi vocale (Android):</strong> solo nel manifest, usata per connettersi al motore vocale del dispositivo per la lettura ad alta voce.`,
      `<strong>Windows:</strong> utilizza le funzionalità vocali, di notifica e WebView2 del sistema operativo; non vengono richieste autorizzazioni aggiuntive per l&rsquo;app.`,
      `AhaTrove non richiede autorizzazioni di archiviazione e non accede a fotocamera, microfono, posizione o contatti. I file vengono scelti solo tramite il selettore di file di sistema.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Backup, esportazioni e crittografia con passphrase',
    html: p(
      `Un genitore può esportare o eseguire il backup dei dati della famiglia in una posizione di propria scelta. I file di backup ed esportazione lasciano l&rsquo;app solo quando il genitore li salva o li condivide esplicitamente; AhaTrove non li carica mai. Una crittografia facoltativa con passphrase protegge il contenuto dei backup con derivazione della chiave PBKDF2-HMAC-SHA256 e AES-256-GCM. Se la passphrase viene persa, il backup crittografato non può essere recuperato né dall&rsquo;editore né da AhaTrove. AhaTrove non gestisce alcuna copia cloud dei dati della famiglia. I file di backup ed esportazione esterni restano sotto il controllo del genitore e dovrebbero essere archiviati in modo sicuro.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Conservazione ed eliminazione',
    html: p(
      `I dati della famiglia restano nell&rsquo;archivio privato dell&rsquo;app finché un genitore non li elimina. Nell&rsquo;Area genitori protetta da PIN puoi eliminare un singolo profilo del bambino, tutti i profili o tutti i dati e le impostazioni della famiglia, inclusi l&rsquo;hash del PIN genitoriale e le istantanee di sicurezza dell&rsquo;app. L&rsquo;eliminazione di un profilo rimuove i progressi, il diario, gli elementi salvati, i risultati dei quiz e le risorse personali. I file di backup o esportazione esterni sono fuori dal controllo dell&rsquo;app e non vengono eliminati dall&rsquo;eliminazione nell&rsquo;app. La disinstallazione di AhaTrove o la cancellazione del suo archivio dell&rsquo;app rimuove i dati privati dell&rsquo;app secondo il comportamento del sistema operativo.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Sicurezza',
    html: p(
      `AhaTrove si basa sull&rsquo;archivio privato dell&rsquo;app, sull&rsquo;account del dispositivo, sul blocco schermo e sulla sandbox del sistema operativo. I PIN genitoriali e i codici di recupero sono memorizzati solo come hash PBKDF2 salati, e la sessione genitoriale esiste solo in memoria con un timeout di inattività e un nuovo blocco quando l&rsquo;app passa in background. I pacchetti di contenuti e i backup vengono convalidati prima dell&rsquo;uso. AhaTrove non scrive nomi dei bambini, note o impostazioni sensibili nei log o nei rapporti sugli arresti anomali. I backup non sono crittografati a meno che il genitore imposti una passphrase; proteggi il dispositivo e i file di backup salvati. Nessun metodo di archiviazione è completamente sicuro, quindi custodisci con cura il dispositivo e i backup.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Servizi e link di terze parti',
    html: p(
      `AhaTrove non vende, noleggia né condivide informazioni personali e non include SDK pubblicitari, di analisi, di attribuzione o di segnalazione degli arresti anomali. Le limitate interazioni con terze parti sono:`,
      `<strong>Google Play / servizi di Google Play</strong> per installazione, aggiornamenti in-app e diagnostica dello store, regolati dall&rsquo;<a href="https://policies.google.com/privacy">informativa sulla privacy di Google</a>; <strong>TinkerFern e Vercel</strong> per l&rsquo;hosting di questa pagina dell&rsquo;informativa, regolati dall&rsquo;<a href="/privacy">informativa sulla privacy del sito TinkerFern</a>; <strong>Microsoft Store e Microsoft Edge WebView2</strong> su Windows, regolati dall&rsquo;<a href="https://privacy.microsoft.com/privacystatement">informativa sulla privacy di Microsoft</a>; e il <strong>motore di sintesi vocale</strong> del dispositivo.`,
      `Questa pagina dell&rsquo;informativa può contenere link a siti esterni come le pagine delle informative di Google o Microsoft. Tali siti applicano le proprie pratiche di privacy. AhaTrove non apre link esterni in modalità bambino; la WebView integrata resta sulle pagine TinkerFern e i link verso altri host non vengono caricati all&rsquo;interno dell&rsquo;app.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Le tue scelte e i tuoi diritti',
    html: p(
      `I genitori e i tutori possono consultare, modificare ed eliminare i dati del profilo in qualsiasi momento nell&rsquo;area genitori, esportare una copia portabile e scegliere se promemoria, lettura ad alta voce e contenuti avanzati sono disponibili. A seconda di dove risiedi (ad esempio ai sensi del GDPR, del UK GDPR, del CCPA/CPRA, della LGPD o di leggi simili), potresti avere diritti di accesso, rettifica, cancellazione, portabilità, limitazione o opposizione al trattamento delle informazioni personali e di reclamo a un&rsquo;autorità di controllo. Poiché AhaTrove memorizza i dati della famiglia solo sul tuo dispositivo e l&rsquo;editore non ne conserva alcuna copia server, tali scelte si esercitano direttamente nell&rsquo;app o disinstallando l&rsquo;app. L&rsquo;editore non vende informazioni personali e non le condivide per la pubblicità comportamentale cross-context.`,
      `Se contatti l&rsquo;assistenza via e-mail, riceviamo il tuo indirizzo e-mail e il contenuto del messaggio, li usiamo solo per rispondere alla tua richiesta e li conserviamo solo per il tempo necessario o richiesto dalla legge. Non includere dettagli personali di un bambino nelle e-mail all&rsquo;assistenza.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Modifiche alla presente informativa sulla privacy',
    html: p(
      `Possiamo aggiornare la presente informativa quando AhaTrove modifica le sue funzioni, i pacchetti di contenuti, le autorizzazioni o il trattamento dei dati. L&rsquo;informativa rivista sarà pubblicata su questa pagina con una nuova data di entrata in vigore e un nuovo numero di versione, e il link alla privacy nell&rsquo;app aprirà la versione corrente. AhaTrove non dispone di account né di lista di distribuzione, quindi ti invitiamo a consultare questa pagina periodicamente.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Informazioni di contatto',
    html: p(
      `Per domande o richieste relative alla privacy di AhaTrove, scrivi a ${mail} o usa la <a href="/contact">pagina dei contatti di TinkerFern</a>. Indica il nome dell&rsquo;app e la piattaforma per consentirci di rispondere in modo accurato.`,
      `AhaTrove è pubblicata con il nome <strong>${SITE.legalName}</strong> e questa informativa è ospitata da TinkerFern all&rsquo;indirizzo <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. La presente informativa descrive l&rsquo;implementazione di AhaTrove 2.3.0 e non costituisce consulenza legale.`,
    ),
  },
];
