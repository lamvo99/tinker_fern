import type { LocaleCode } from './config';

export interface ToolLink {
  slug: string;
  label: string;
}

export interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  searchPlaceholder: string;
  searchButton: string;
  quickLabel: string;
  quickLinks: ToolLink[];
  popularTitle: string;
  popularSubtitle: string;
  allTools: string;
  popularTools: ToolLink[];
  benefits: Array<{ title: string; text: string }>;
  privacyTitle: string;
  privacyP1: string;
  privacyP2: string;
  privacyLink: string;
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  ctaTitle: string;
  ctaText: string;
  ctaTools: string;
  ctaPrivate: string;
}

export const HOME_COPY: Record<LocaleCode, HomeCopy> = {
  en: {
    metaTitle: 'Free Online Tools – No Upload, No Signup',
    metaDescription:
      'Free browser tools for PDF, images, JSON and everyday calculations. Everything runs locally; no upload, no signup, no account required.',
    eyebrow: '38 tools · everything runs locally',
    h1: 'Free online tools that run in your browser.',
    lede: 'Compress, convert, merge and format without sending files to a server. Your files and text stay on your device.',
    searchPlaceholder: 'Search for a tool, e.g. compress image or format JSON',
    searchButton: 'Search',
    quickLabel: 'Quick start',
    quickLinks: [
      { slug: 'image-compressor', label: 'Compress an image' },
      { slug: 'merge-pdf', label: 'Merge PDF' },
      { slug: 'json-formatter', label: 'Format JSON' },
      { slug: 'word-counter', label: 'Count words' },
    ],
    popularTitle: 'Popular tools',
    popularSubtitle: 'Start with the task you need. No account, no install.',
    allTools: 'See all 38 tools',
    popularTools: [
      { slug: 'image-compressor', label: 'Image Compressor' },
      { slug: 'merge-pdf', label: 'Merge PDF' },
      { slug: 'json-formatter', label: 'JSON Formatter' },
      { slug: 'word-counter', label: 'Word Counter' },
      { slug: 'split-pdf', label: 'Split PDF' },
      { slug: 'color-contrast-checker', label: 'Color Contrast Checker' },
    ],
    benefits: [
      {
        title: 'Private by design',
        text: 'The file is read and processed in the tab. There is no upload endpoint and no server copy.',
      },
      {
        title: 'No account needed',
        text: 'Open a tool and use it. Preferences are optional and stored only in your browser.',
      },
      {
        title: 'Fast and transparent',
        text: 'Static pages and visible limits. If a conversion is not possible, the tool says so.',
      },
    ],
    privacyTitle: 'Verify local processing yourself',
    privacyP1:
      'Open the browser developer tools, clear the Network panel and run a conversion. Your file content and filename do not appear in a request.',
    privacyP2:
      'You can also load a page, switch the network offline and repeat the task. Loading the tool is not the same as uploading your file.',
    privacyLink: 'How local processing works',
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Are my files uploaded?',
        a: 'No. Tools use browser APIs such as Canvas, Web Crypto and pdf-lib. Files are processed in the tab and never sent to a server.',
      },
      {
        q: 'Is it really free?',
        a: 'Yes. There is no paywall, no account and no daily limit beyond the per-tool size limits shown on each page.',
      },
      {
        q: 'Does it work offline?',
        a: 'After the page and its script are cached, many tools keep working offline. The first visit still needs a network connection.',
      },
      {
        q: 'Why are some tools in English only?',
        a: 'The interface and guides are originally written in English. Localized landing pages are being added; the tool itself uses standard technical labels.',
      },
    ],
    ctaTitle: 'Need a different task?',
    ctaText: 'Browse the complete directory or read how the local-processing model works.',
    ctaTools: 'Explore all tools',
    ctaPrivate: 'Read about private tools',
  },
  es: {
    metaTitle: 'Herramientas online gratis y privadas',
    metaDescription:
      'Comprime imágenes, une o divide PDF, formatea JSON y calcula sin subir archivos. Herramientas gratis en tu navegador, sin cuenta ni instalación.',
    eyebrow: '38 herramientas · todo se procesa en tu navegador',
    h1: 'Herramientas online gratis que no suben tus archivos.',
    lede: 'Comprime, convierte, une y da formato sin enviar nada a un servidor. Tus archivos y tu texto se quedan en tu dispositivo.',
    searchPlaceholder: 'Busca una herramienta: comprimir imagen, unir PDF, JSON…',
    searchButton: 'Buscar',
    quickLabel: 'Accesos rápidos',
    quickLinks: [
      { slug: 'image-compressor', label: 'Comprimir imagen' },
      { slug: 'merge-pdf', label: 'Unir PDF' },
      { slug: 'json-formatter', label: 'Formatear JSON' },
      { slug: 'word-counter', label: 'Contar palabras' },
    ],
    popularTitle: 'Herramientas populares',
    popularSubtitle: 'Empieza por la tarea que necesitas. Sin cuenta y sin instalar nada.',
    allTools: 'Ver las 38 herramientas',
    popularTools: [
      { slug: 'image-compressor', label: 'Compresor de imágenes' },
      { slug: 'merge-pdf', label: 'Unir PDF' },
      { slug: 'json-formatter', label: 'Formateador JSON' },
      { slug: 'word-counter', label: 'Contador de palabras' },
      { slug: 'split-pdf', label: 'Dividir PDF' },
      { slug: 'color-contrast-checker', label: 'Contraste de color' },
    ],
    benefits: [
      {
        title: 'Privacidad real',
        text: 'El archivo se lee y se procesa en la pestaña. No hay subida ni copia en un servidor.',
      },
      {
        title: 'Sin cuenta',
        text: 'Abre la herramienta y úsala. Las preferencias son opcionales y se guardan solo en el navegador.',
      },
      {
        title: 'Rápido y transparente',
        text: 'Páginas estáticas y límites visibles. Si una conversión no es posible, la herramienta lo indica.',
      },
    ],
    privacyTitle: 'Compruébalo tú mismo',
    privacyP1:
      'Abre las herramientas de desarrollo, vacía el panel Red y realiza una conversión. El contenido y el nombre del archivo no aparecen en ninguna petición.',
    privacyP2:
      'También puedes cargar la página, desconectar la red y repetir la tarea. Cargar la herramienta no es lo mismo que subir tu archivo.',
    privacyLink: 'Cómo funciona el procesamiento local',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Se suben mis archivos?',
        a: 'No. Las herramientas usan API del navegador como Canvas, Web Crypto y pdf-lib. Todo se procesa en la pestaña y no se envía a un servidor.',
      },
      {
        q: '¿Es realmente gratis?',
        a: 'Sí. No hay muro de pago, cuenta ni límite diario más allá del tamaño máximo indicado en cada herramienta.',
      },
      {
        q: '¿Funciona sin conexión?',
        a: 'Cuando la página y su script están en caché, muchas herramientas siguen funcionando sin red. La primera visita necesita conexión.',
      },
      {
        q: '¿Por qué algunas herramientas están solo en inglés?',
        a: 'La interfaz y las guías se escribieron originalmente en inglés. Estamos añadiendo páginas de entrada localizadas; las etiquetas técnicas siguen siendo estándar.',
      },
    ],
    ctaTitle: '¿Necesitas otra tarea?',
    ctaText: 'Consulta el directorio completo o descubre cómo funciona el procesamiento local.',
    ctaTools: 'Explorar todas las herramientas',
    ctaPrivate: 'Leer sobre herramientas privadas',
  },
  pt: {
    metaTitle: 'Ferramentas online grátis e privadas',
    metaDescription:
      'Comprima imagens, junte ou divida PDFs, formate JSON e calcule sem enviar arquivos. Ferramentas grátis no navegador, sem conta e sem instalação.',
    eyebrow: '38 ferramentas · tudo roda no seu navegador',
    h1: 'Ferramentas online grátis que não enviam seus arquivos.',
    lede: 'Comprima, converta, junte e formate sem mandar nada para um servidor. Seus arquivos e textos ficam no seu dispositivo.',
    searchPlaceholder: 'Busque uma ferramenta: comprimir imagem, juntar PDF, JSON…',
    searchButton: 'Buscar',
    quickLabel: 'Acesso rápido',
    quickLinks: [
      { slug: 'image-compressor', label: 'Comprimir imagem' },
      { slug: 'merge-pdf', label: 'Juntar PDF' },
      { slug: 'json-formatter', label: 'Formatar JSON' },
      { slug: 'word-counter', label: 'Contar palavras' },
    ],
    popularTitle: 'Ferramentas populares',
    popularSubtitle: 'Comece pela tarefa que você precisa. Sem conta e sem instalar nada.',
    allTools: 'Ver todas as 38 ferramentas',
    popularTools: [
      { slug: 'image-compressor', label: 'Compressor de imagens' },
      { slug: 'merge-pdf', label: 'Juntar PDF' },
      { slug: 'json-formatter', label: 'Formatador JSON' },
      { slug: 'word-counter', label: 'Contador de palavras' },
      { slug: 'split-pdf', label: 'Dividir PDF' },
      { slug: 'color-contrast-checker', label: 'Contraste de cores' },
    ],
    benefits: [
      {
        title: 'Privacidade de verdade',
        text: 'O arquivo é lido e processado na aba. Não existe upload nem cópia em servidor.',
      },
      {
        title: 'Sem conta',
        text: 'Abra a ferramenta e use. As preferências são opcionais e ficam apenas no navegador.',
      },
      {
        title: 'Rápido e transparente',
        text: 'Páginas estáticas e limites visíveis. Se uma conversão não for possível, a ferramenta avisa.',
      },
    ],
    privacyTitle: 'Comprove você mesmo',
    privacyP1:
      'Abra as ferramentas de desenvolvedor, limpe o painel Rede e faça uma conversão. O conteúdo e o nome do arquivo não aparecem em nenhuma requisição.',
    privacyP2:
      'Você também pode carregar a página, ficar offline e repetir a tarefa. Carregar a ferramenta não é o mesmo que enviar seu arquivo.',
    privacyLink: 'Como funciona o processamento local',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Meus arquivos são enviados?',
        a: 'Não. As ferramentas usam APIs do navegador como Canvas, Web Crypto e pdf-lib. Tudo é processado na aba e não vai para um servidor.',
      },
      {
        q: 'É realmente grátis?',
        a: 'Sim. Não há assinatura, conta nem limite diário além do tamanho máximo indicado em cada ferramenta.',
      },
      {
        q: 'Funciona offline?',
        a: 'Depois que a página e o script ficam em cache, muitas ferramentas continuam funcionando sem rede. A primeira visita precisa de conexão.',
      },
      {
        q: 'Por que algumas ferramentas estão só em inglês?',
        a: 'A interface e os guias foram escritos primeiro em inglês. Estamos adicionando páginas de entrada localizadas; os rótulos técnicos seguem o padrão.',
      },
    ],
    ctaTitle: 'Precisa de outra tarefa?',
    ctaText: 'Veja o diretório completo ou entenda como funciona o processamento local.',
    ctaTools: 'Explorar todas as ferramentas',
    ctaPrivate: 'Ler sobre ferramentas privadas',
  },
  fr: {
    metaTitle: 'Outils en ligne gratuits et privés',
    metaDescription:
      'Compressez des images, fusionnez ou divisez des PDF, formatez du JSON et calculez sans téléverser vos fichiers. Gratuit, dans le navigateur, sans compte.',
    eyebrow: '38 outils · tout s’exécute dans votre navigateur',
    h1: 'Des outils en ligne gratuits qui ne téléversent pas vos fichiers.',
    lede: 'Compressez, convertissez, fusionnez et formatez sans envoyer de fichier à un serveur. Vos fichiers et vos textes restent sur votre appareil.',
    searchPlaceholder: 'Rechercher un outil : compresser une image, fusionner un PDF, JSON…',
    searchButton: 'Rechercher',
    quickLabel: 'Accès rapide',
    quickLinks: [
      { slug: 'image-compressor', label: 'Compresser une image' },
      { slug: 'merge-pdf', label: 'Fusionner un PDF' },
      { slug: 'json-formatter', label: 'Formater du JSON' },
      { slug: 'word-counter', label: 'Compter les mots' },
    ],
    popularTitle: 'Outils populaires',
    popularSubtitle: 'Commencez par la tâche dont vous avez besoin. Sans compte ni installation.',
    allTools: 'Voir les 38 outils',
    popularTools: [
      { slug: 'image-compressor', label: 'Compresseur d’images' },
      { slug: 'merge-pdf', label: 'Fusionner un PDF' },
      { slug: 'json-formatter', label: 'Formateur JSON' },
      { slug: 'word-counter', label: 'Compteur de mots' },
      { slug: 'split-pdf', label: 'Diviser un PDF' },
      { slug: 'color-contrast-checker', label: 'Contraste des couleurs' },
    ],
    benefits: [
      {
        title: 'Confidentialité réelle',
        text: 'Le fichier est lu et traité dans l’onglet. Aucun envoi, aucune copie sur un serveur.',
      },
      {
        title: 'Sans compte',
        text: 'Ouvrez l’outil et utilisez-le. Les préférences sont facultatives et restent dans le navigateur.',
      },
      {
        title: 'Rapide et transparent',
        text: 'Pages statiques et limites affichées. Si une conversion est impossible, l’outil le dit clairement.',
      },
    ],
    privacyTitle: 'Vérifiez le traitement local vous-même',
    privacyP1:
      'Ouvrez les outils de développement, videz le panneau Réseau et lancez une conversion. Le contenu et le nom du fichier n’apparaissent dans aucune requête.',
    privacyP2:
      'Vous pouvez aussi charger la page, passer hors ligne et refaire la tâche. Charger l’outil n’est pas la même chose que téléverser votre fichier.',
    privacyLink: 'Comment fonctionne le traitement local',
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Mes fichiers sont-ils téléversés ?',
        a: 'Non. Les outils utilisent des API du navigateur comme Canvas, Web Crypto et pdf-lib. Tout est traité dans l’onglet, sans envoi à un serveur.',
      },
      {
        q: 'Est-ce vraiment gratuit ?',
        a: 'Oui. Pas de paywall, pas de compte et pas de limite quotidienne au-delà de la taille maximale indiquée pour chaque outil.',
      },
      {
        q: 'Cela fonctionne-t-il hors ligne ?',
        a: 'Une fois la page et son script en cache, de nombreux outils continuent de fonctionner hors ligne. La première visite nécessite une connexion.',
      },
      {
        q: 'Pourquoi certains outils sont-ils uniquement en anglais ?',
        a: 'L’interface et les guides ont d’abord été rédigés en anglais. Des pages d’accueil localisées sont ajoutées ; les libellés techniques restent standard.',
      },
    ],
    ctaTitle: 'Besoin d’une autre tâche ?',
    ctaText: 'Parcourez le répertoire complet ou découvrez le fonctionnement du traitement local.',
    ctaTools: 'Explorer tous les outils',
    ctaPrivate: 'En savoir plus sur les outils privés',
  },
  de: {
    metaTitle: 'Kostenlose Online-Tools ohne Upload',
    metaDescription:
      'Bilder komprimieren, PDFs zusammenfügen oder teilen, JSON formatieren und rechnen, ohne Dateien hochzuladen. Kostenlos im Browser, ohne Konto.',
    eyebrow: '38 Tools · alles läuft in Ihrem Browser',
    h1: 'Kostenlose Online-Tools, die Ihre Dateien nicht hochladen.',
    lede: 'Komprimieren, konvertieren, zusammenfügen und formatieren, ohne etwas an einen Server zu senden. Dateien und Texte bleiben auf Ihrem Gerät.',
    searchPlaceholder: 'Tool suchen, z. B. Bild komprimieren, PDF zusammenfügen, JSON …',
    searchButton: 'Suchen',
    quickLabel: 'Schnellstart',
    quickLinks: [
      { slug: 'image-compressor', label: 'Bild komprimieren' },
      { slug: 'merge-pdf', label: 'PDF zusammenfügen' },
      { slug: 'json-formatter', label: 'JSON formatieren' },
      { slug: 'word-counter', label: 'Wörter zählen' },
    ],
    popularTitle: 'Beliebte Tools',
    popularSubtitle: 'Starten Sie mit der Aufgabe, die Sie brauchen. Kein Konto, keine Installation.',
    allTools: 'Alle 38 Tools ansehen',
    popularTools: [
      { slug: 'image-compressor', label: 'Bildkomprimierung' },
      { slug: 'merge-pdf', label: 'PDF zusammenfügen' },
      { slug: 'json-formatter', label: 'JSON-Formatierer' },
      { slug: 'word-counter', label: 'Wortzähler' },
      { slug: 'split-pdf', label: 'PDF teilen' },
      { slug: 'color-contrast-checker', label: 'Farbkontrast prüfen' },
    ],
    benefits: [
      {
        title: 'Wirklich privat',
        text: 'Die Datei wird im Tab gelesen und verarbeitet. Es gibt keinen Upload-Endpunkt und keine Serverkopie.',
      },
      {
        title: 'Kein Konto nötig',
        text: 'Tool öffnen und loslegen. Einstellungen sind optional und werden nur im Browser gespeichert.',
      },
      {
        title: 'Schnell und transparent',
        text: 'Statische Seiten und sichtbare Grenzen. Wenn eine Konvertierung nicht möglich ist, sagt das Tool es.',
      },
    ],
    privacyTitle: 'Lokale Verarbeitung selbst prüfen',
    privacyP1:
      'Öffnen Sie die Entwicklertools, leeren Sie das Netzwerk-Panel und führen Sie eine Konvertierung aus. Dateiinhalt und Dateiname erscheinen in keiner Anfrage.',
    privacyP2:
      'Sie können die Seite auch laden, offline gehen und die Aufgabe wiederholen. Das Laden des Tools ist kein Upload Ihrer Datei.',
    privacyLink: 'So funktioniert lokale Verarbeitung',
    faqTitle: 'Häufige Fragen',
    faqs: [
      {
        q: 'Werden meine Dateien hochgeladen?',
        a: 'Nein. Die Tools nutzen Browser-APIs wie Canvas, Web Crypto und pdf-lib. Alles läuft im Tab und wird nicht an einen Server gesendet.',
      },
      {
        q: 'Ist es wirklich kostenlos?',
        a: 'Ja. Keine Paywall, kein Konto und kein Tageslimit außer der jeweils angegebenen Maximalgröße.',
      },
      {
        q: 'Funktioniert es offline?',
        a: 'Sobald Seite und Skript im Cache liegen, funktionieren viele Tools offline weiter. Der erste Besuch braucht eine Verbindung.',
      },
      {
        q: 'Warum sind manche Tools nur auf Englisch?',
        a: 'Oberfläche und Leitfäden wurden zuerst auf Englisch geschrieben. Lokalisierte Einstiegsseiten kommen hinzu; technische Bezeichnungen bleiben Standard.',
      },
    ],
    ctaTitle: 'Eine andere Aufgabe?',
    ctaText: 'Durchsuchen Sie das komplette Verzeichnis oder lesen Sie, wie lokale Verarbeitung funktioniert.',
    ctaTools: 'Alle Tools entdecken',
    ctaPrivate: 'Mehr über private Tools',
  },
  it: {
    metaTitle: 'Strumenti online gratuiti e privati',
    metaDescription:
      'Comprimi immagini, unisci o dividi PDF, formatta JSON e calcola senza caricare file. Strumenti gratuiti nel browser, senza account né installazione.',
    eyebrow: '38 strumenti · tutto gira nel tuo browser',
    h1: 'Strumenti online gratuiti che non caricano i tuoi file.',
    lede: 'Comprimi, converti, unisci e formatta senza inviare nulla a un server. File e testi restano sul tuo dispositivo.',
    searchPlaceholder: 'Cerca uno strumento: comprimere un’immagine, unire PDF, JSON…',
    searchButton: 'Cerca',
    quickLabel: 'Accesso rapido',
    quickLinks: [
      { slug: 'image-compressor', label: 'Comprimi immagine' },
      { slug: 'merge-pdf', label: 'Unisci PDF' },
      { slug: 'json-formatter', label: 'Formatta JSON' },
      { slug: 'word-counter', label: 'Conta parole' },
    ],
    popularTitle: 'Strumenti popolari',
    popularSubtitle: 'Inizia dal compito che ti serve. Nessun account, nessuna installazione.',
    allTools: 'Vedi tutti i 38 strumenti',
    popularTools: [
      { slug: 'image-compressor', label: 'Compressore di immagini' },
      { slug: 'merge-pdf', label: 'Unisci PDF' },
      { slug: 'json-formatter', label: 'Formattatore JSON' },
      { slug: 'word-counter', label: 'Contatore parole' },
      { slug: 'split-pdf', label: 'Dividi PDF' },
      { slug: 'color-contrast-checker', label: 'Contrasto colori' },
    ],
    benefits: [
      {
        title: 'Privacy concreta',
        text: 'Il file viene letto ed elaborato nella scheda. Non esiste un endpoint di upload né una copia sul server.',
      },
      {
        title: 'Nessun account',
        text: 'Apri lo strumento e usalo. Le preferenze sono facoltative e restano nel browser.',
      },
      {
        title: 'Veloce e trasparente',
        text: 'Pagine statiche e limiti visibili. Se una conversione non è possibile, lo strumento te lo dice.',
      },
    ],
    privacyTitle: 'Verifica tu stesso l’elaborazione locale',
    privacyP1:
      'Apri gli strumenti di sviluppo, svuota il pannello Rete e avvia una conversione. Contenuto e nome del file non compaiono in nessuna richiesta.',
    privacyP2:
      'Puoi anche caricare la pagina, andare offline e ripetere l’operazione. Caricare lo strumento non significa caricare il tuo file.',
    privacyLink: 'Come funziona l’elaborazione locale',
    faqTitle: 'Domande frequenti',
    faqs: [
      {
        q: 'I miei file vengono caricati?',
        a: 'No. Gli strumenti usano API del browser come Canvas, Web Crypto e pdf-lib. Tutto viene elaborato nella scheda e non inviato a un server.',
      },
      {
        q: 'È davvero gratuito?',
        a: 'Sì. Nessun paywall, nessun account e nessun limite giornaliero oltre alla dimensione massima indicata per ogni strumento.',
      },
      {
        q: 'Funziona offline?',
        a: 'Dopo che pagina e script sono in cache, molti strumenti continuano a funzionare offline. La prima visita richiede una connessione.',
      },
      {
        q: 'Perché alcuni strumenti sono solo in inglese?',
        a: 'L’interfaccia e le guide sono state scritte prima in inglese. Stiamo aggiungendo pagine di accesso localizzate; le etichette tecniche restano standard.',
      },
    ],
    ctaTitle: 'Ti serve un altro compito?',
    ctaText: 'Sfoglia la directory completa o scopri come funziona l’elaborazione locale.',
    ctaTools: 'Esplora tutti gli strumenti',
    ctaPrivate: 'Scopri gli strumenti privati',
  },
  ru: {
    metaTitle: 'Бесплатные онлайн-инструменты без загрузки',
    metaDescription:
      'Сжимайте изображения, объединяйте и делите PDF, форматируйте JSON и считайте, не загружая файлы. Бесплатно в браузере, без аккаунта.',
    eyebrow: '38 инструмента · всё работает в браузере',
    h1: 'Бесплатные онлайн-инструменты, которые не загружают ваши файлы.',
    lede: 'Сжимайте, конвертируйте, объединяйте и форматируйте, не отправляя файлы на сервер. Файлы и текст остаются на вашем устройстве.',
    searchPlaceholder: 'Найдите инструмент: сжать изображение, объединить PDF, JSON…',
    searchButton: 'Найти',
    quickLabel: 'Быстрый доступ',
    quickLinks: [
      { slug: 'image-compressor', label: 'Сжать изображение' },
      { slug: 'merge-pdf', label: 'Объединить PDF' },
      { slug: 'json-formatter', label: 'Форматировать JSON' },
      { slug: 'word-counter', label: 'Считать слова' },
    ],
    popularTitle: 'Популярные инструменты',
    popularSubtitle: 'Начните с нужной задачи. Без аккаунта и установки.',
    allTools: 'Все 38 инструмента',
    popularTools: [
      { slug: 'image-compressor', label: 'Сжатие изображений' },
      { slug: 'merge-pdf', label: 'Объединить PDF' },
      { slug: 'json-formatter', label: 'Форматирование JSON' },
      { slug: 'word-counter', label: 'Счётчик слов' },
      { slug: 'split-pdf', label: 'Разделить PDF' },
      { slug: 'color-contrast-checker', label: 'Контраст цветов' },
    ],
    benefits: [
      {
        title: 'Настоящая приватность',
        text: 'Файл читается и обрабатывается во вкладке. Нет загрузки на сервер и серверной копии.',
      },
      {
        title: 'Без аккаунта',
        text: 'Откройте инструмент и работайте. Настройки необязательны и хранятся только в браузере.',
      },
      {
        title: 'Быстро и прозрачно',
        text: 'Статические страницы и видимые ограничения. Если конвертация невозможна, инструмент сообщит об этом.',
      },
    ],
    privacyTitle: 'Проверьте локальную обработку сами',
    privacyP1:
      'Откройте инструменты разработчика, очистите панель «Сеть» и выполните конвертацию. Содержимое и имя файла не появятся ни в одном запросе.',
    privacyP2:
      'Можно также загрузить страницу, отключить сеть и повторить задачу. Загрузка инструмента не означает загрузку файла.',
    privacyLink: 'Как работает локальная обработка',
    faqTitle: 'Частые вопросы',
    faqs: [
      {
        q: 'Загружаются ли мои файлы?',
        a: 'Нет. Инструменты используют API браузера: Canvas, Web Crypto и pdf-lib. Всё обрабатывается во вкладке и не отправляется на сервер.',
      },
      {
        q: 'Это действительно бесплатно?',
        a: 'Да. Нет платного доступа, аккаунта и дневного лимита, кроме максимального размера, указанного для каждого инструмента.',
      },
      {
        q: 'Работает ли офлайн?',
        a: 'После кэширования страницы и скрипта многие инструменты работают без сети. Первый визит требует подключения.',
      },
      {
        q: 'Почему некоторые инструменты только на английском?',
        a: 'Интерфейс и руководства изначально написаны на английском. Мы добавляем локализованные страницы; технические подписи остаются стандартными.',
      },
    ],
    ctaTitle: 'Нужна другая задача?',
    ctaText: 'Откройте полный каталог или узнайте, как работает локальная обработка.',
    ctaTools: 'Все инструменты',
    ctaPrivate: 'О приватных инструментах',
  },
  id: {
    metaTitle: 'Alat online gratis tanpa unggah',
    metaDescription:
      'Kompres gambar, gabung atau pisah PDF, format JSON, dan hitung tanpa mengunggah file. Alat gratis di browser, tanpa akun atau instalasi.',
    eyebrow: '38 alat · semua berjalan di browser Anda',
    h1: 'Alat online gratis yang tidak mengunggah file Anda.',
    lede: 'Kompres, konversi, gabung, dan format tanpa mengirim apa pun ke server. File dan teks tetap di perangkat Anda.',
    searchPlaceholder: 'Cari alat: kompres gambar, gabung PDF, format JSON…',
    searchButton: 'Cari',
    quickLabel: 'Akses cepat',
    quickLinks: [
      { slug: 'image-compressor', label: 'Kompres gambar' },
      { slug: 'merge-pdf', label: 'Gabung PDF' },
      { slug: 'json-formatter', label: 'Format JSON' },
      { slug: 'word-counter', label: 'Hitung kata' },
    ],
    popularTitle: 'Alat populer',
    popularSubtitle: 'Mulai dari tugas yang Anda butuhkan. Tanpa akun dan tanpa instalasi.',
    allTools: 'Lihat semua 38 alat',
    popularTools: [
      { slug: 'image-compressor', label: 'Kompresor gambar' },
      { slug: 'merge-pdf', label: 'Gabung PDF' },
      { slug: 'json-formatter', label: 'Formatter JSON' },
      { slug: 'word-counter', label: 'Penghitung kata' },
      { slug: 'split-pdf', label: 'Pisah PDF' },
      { slug: 'color-contrast-checker', label: 'Kontras warna' },
    ],
    benefits: [
      {
        title: 'Privasi sebenarnya',
        text: 'File dibaca dan diproses di tab. Tidak ada endpoint unggah dan tidak ada salinan di server.',
      },
      {
        title: 'Tanpa akun',
        text: 'Buka alat dan langsung pakai. Preferensi opsional dan hanya disimpan di browser.',
      },
      {
        title: 'Cepat dan transparan',
        text: 'Halaman statis dan batas yang terlihat. Jika konversi tidak mungkin, alat akan memberi tahu.',
      },
    ],
    privacyTitle: 'Buktikan sendiri pemrosesan lokalnya',
    privacyP1:
      'Buka developer tools, kosongkan panel Network, lalu jalankan konversi. Isi dan nama file tidak muncul di permintaan mana pun.',
    privacyP2:
      'Anda juga bisa memuat halaman, mematikan jaringan, lalu mengulangi tugas. Memuat alat bukan berarti mengunggah file.',
    privacyLink: 'Cara kerja pemrosesan lokal',
    faqTitle: 'Pertanyaan umum',
    faqs: [
      {
        q: 'Apakah file saya diunggah?',
        a: 'Tidak. Alat memakai API browser seperti Canvas, Web Crypto, dan pdf-lib. Semua diproses di tab dan tidak dikirim ke server.',
      },
      {
        q: 'Apakah benar-benar gratis?',
        a: 'Ya. Tidak ada paywall, akun, atau batas harian selain ukuran maksimum yang tertera di setiap alat.',
      },
      {
        q: 'Apakah bisa offline?',
        a: 'Setelah halaman dan skrip tersimpan di cache, banyak alat tetap bekerja offline. Kunjungan pertama tetap butuh koneksi.',
      },
      {
        q: 'Mengapa sebagian alat hanya berbahasa Inggris?',
        a: 'Antarmuka dan panduan awalnya ditulis dalam bahasa Inggris. Halaman masuk terlokalisasi sedang ditambahkan; label teknis tetap standar.',
      },
    ],
    ctaTitle: 'Butuh tugas lain?',
    ctaText: 'Jelajahi direktori lengkap atau baca cara kerja pemrosesan lokal.',
    ctaTools: 'Jelajahi semua alat',
    ctaPrivate: 'Tentang alat privat',
  },
  ja: {
    metaTitle: '無料のオンラインツール',
    metaDescription:
      '画像圧縮、PDFの結合・分割、JSON整形、計算をアップロードなしで実行。ブラウザ内で完結する無料ツールで、アカウントもインストールも不要です。',
    eyebrow: '38個のツール · すべてブラウザ内で処理',
    h1: 'ファイルをアップロードしない無料オンラインツール。',
    lede: 'サーバーに送らずに圧縮・変換・結合・整形ができます。ファイルとテキストは端末の中に残ります。',
    searchPlaceholder: 'ツールを検索：画像圧縮、PDF結合、JSON整形など',
    searchButton: '検索',
    quickLabel: 'クイックアクセス',
    quickLinks: [
      { slug: 'image-compressor', label: '画像を圧縮' },
      { slug: 'merge-pdf', label: 'PDFを結合' },
      { slug: 'json-formatter', label: 'JSONを整形' },
      { slug: 'word-counter', label: '文字数を数える' },
    ],
    popularTitle: '人気のツール',
    popularSubtitle: '必要な作業から始められます。アカウントもインストールも不要です。',
    allTools: '38個のツールをすべて見る',
    popularTools: [
      { slug: 'image-compressor', label: '画像圧縮' },
      { slug: 'merge-pdf', label: 'PDF結合' },
      { slug: 'json-formatter', label: 'JSONフォーマッター' },
      { slug: 'word-counter', label: '文字数カウント' },
      { slug: 'split-pdf', label: 'PDF分割' },
      { slug: 'color-contrast-checker', label: '色のコントラスト' },
    ],
    benefits: [
      {
        title: '本当のプライバシー',
        text: 'ファイルはタブ内で読み込まれ、処理されます。アップロード先もサーバー上のコピーもありません。',
      },
      {
        title: 'アカウント不要',
        text: 'ツールを開いてすぐ使えます。設定は任意で、ブラウザ内だけに保存されます。',
      },
      {
        title: '高速で透明',
        text: '静的ページと表示された上限。変換できない場合は、その旨をきちんと表示します。',
      },
    ],
    privacyTitle: 'ローカル処理を自分で確認',
    privacyP1:
      '開発者ツールを開き、ネットワークパネルを空にして変換を実行してください。ファイルの内容や名前はどのリクエストにも現れません。',
    privacyP2:
      'ページを読み込んだ後にネットワークをオフにして、同じ作業を繰り返すこともできます。ツールの読み込みとファイルのアップロードは別物です。',
    privacyLink: 'ローカル処理の仕組み',
    faqTitle: 'よくある質問',
    faqs: [
      {
        q: 'ファイルはアップロードされますか？',
        a: 'いいえ。Canvas、Web Crypto、pdf-lib などのブラウザAPIを使い、タブ内で処理します。サーバーには送信しません。',
      },
      {
        q: '本当に無料ですか？',
        a: 'はい。各ツールに表示された最大サイズ以外に、課金、アカウント、1日の回数制限はありません。',
      },
      {
        q: 'オフラインでも使えますか？',
        a: 'ページとスクリプトがキャッシュされた後は、多くのツールがオフラインでも動作します。初回訪問には接続が必要です。',
      },
      {
        q: '一部のツールが英語なのはなぜですか？',
        a: '画面とガイドは最初に英語で作成しました。現在、地域向けの入口ページを追加しています。技術用語は標準表記のままです。',
      },
    ],
    ctaTitle: '別の作業が必要ですか？',
    ctaText: 'ツール一覧を見るか、ローカル処理の仕組みをお読みください。',
    ctaTools: 'すべてのツールを見る',
    ctaPrivate: 'プライベートツールについて',
  },
  ko: {
    metaTitle: '무료 온라인 도구',
    metaDescription:
      '이미지 압축, PDF 병합·분할, JSON 정리, 계산을 업로드 없이 실행하세요. 브라우저에서 바로 작동하는 무료 도구이며 계정과 설치가 필요 없습니다.',
    eyebrow: '도구 38개 · 모두 브라우저에서 처리',
    h1: '파일을 업로드하지 않는 무료 온라인 도구.',
    lede: '서버로 보내지 않고 압축, 변환, 병합, 정리를 할 수 있습니다. 파일과 텍스트는 기기에 남습니다.',
    searchPlaceholder: '도구 검색: 이미지 압축, PDF 병합, JSON 정리 등',
    searchButton: '검색',
    quickLabel: '빠른 시작',
    quickLinks: [
      { slug: 'image-compressor', label: '이미지 압축' },
      { slug: 'merge-pdf', label: 'PDF 병합' },
      { slug: 'json-formatter', label: 'JSON 정리' },
      { slug: 'word-counter', label: '단어 수 세기' },
    ],
    popularTitle: '인기 도구',
    popularSubtitle: '필요한 작업부터 시작하세요. 계정도 설치도 필요 없습니다.',
    allTools: '도구 38개 모두 보기',
    popularTools: [
      { slug: 'image-compressor', label: '이미지 압축' },
      { slug: 'merge-pdf', label: 'PDF 병합' },
      { slug: 'json-formatter', label: 'JSON 포맷터' },
      { slug: 'word-counter', label: '단어 수 세기' },
      { slug: 'split-pdf', label: 'PDF 분할' },
      { slug: 'color-contrast-checker', label: '색상 대비 검사' },
    ],
    benefits: [
      {
        title: '진짜 개인정보 보호',
        text: '파일은 탭 안에서 읽고 처리됩니다. 업로드 경로도 서버 사본도 없습니다.',
      },
      {
        title: '계정 불필요',
        text: '도구를 열고 바로 사용하세요. 설정은 선택 사항이며 브라우저에만 저장됩니다.',
      },
      {
        title: '빠르고 투명하게',
        text: '정적 페이지와 눈에 보이는 제한. 변환이 불가능하면 도구가 분명히 알려 줍니다.',
      },
    ],
    privacyTitle: '로컬 처리를 직접 확인하세요',
    privacyP1:
      '개발자 도구를 열고 네트워크 패널을 비운 뒤 변환을 실행하세요. 파일 내용과 이름은 어떤 요청에도 나타나지 않습니다.',
    privacyP2:
      '페이지를 불러온 뒤 네트워크를 끄고 같은 작업을 반복해도 됩니다. 도구를 불러오는 것과 파일을 업로드하는 것은 다릅니다.',
    privacyLink: '로컬 처리 방식 알아보기',
    faqTitle: '자주 묻는 질문',
    faqs: [
      {
        q: '파일이 업로드되나요?',
        a: '아니요. Canvas, Web Crypto, pdf-lib 같은 브라우저 API를 사용해 탭 안에서 처리하며 서버로 보내지 않습니다.',
      },
      {
        q: '정말 무료인가요?',
        a: '네. 각 도구에 표시된 최대 크기 외에 유료 결제, 계정, 일일 횟수 제한이 없습니다.',
      },
      {
        q: '오프라인에서도 되나요?',
        a: '페이지와 스크립트가 캐시된 뒤에는 많은 도구가 오프라인에서도 작동합니다. 첫 방문에는 연결이 필요합니다.',
      },
      {
        q: '일부 도구가 영어인 이유는 무엇인가요?',
        a: '인터페이스와 가이드는 처음에 영어로 작성했습니다. 현재 지역별 진입 페이지를 추가하고 있으며 기술 용어는 표준 표기를 유지합니다.',
      },
    ],
    ctaTitle: '다른 작업이 필요하신가요?',
    ctaText: '전체 디렉터리를 보거나 로컬 처리 방식이 어떻게 작동하는지 읽어 보세요.',
    ctaTools: '모든 도구 둘러보기',
    ctaPrivate: '프라이빗 도구 알아보기',
  },
  zh: {
    metaTitle: '免费在线工具，无需上传',
    metaDescription:
      '无需上传即可压缩图片、合并或拆分 PDF、格式化 JSON 并完成计算。浏览器内运行，免费、无需账号、无需安装。',
    eyebrow: '38 个工具 · 全部在浏览器中运行',
    h1: '不上传文件的免费在线工具。',
    lede: '无需把文件发送到服务器，即可压缩、转换、合并和格式化。文件和文本始终留在你的设备上。',
    searchPlaceholder: '搜索工具：压缩图片、合并 PDF、格式化 JSON……',
    searchButton: '搜索',
    quickLabel: '快速开始',
    quickLinks: [
      { slug: 'image-compressor', label: '压缩图片' },
      { slug: 'merge-pdf', label: '合并 PDF' },
      { slug: 'json-formatter', label: '格式化 JSON' },
      { slug: 'word-counter', label: '统计字数' },
    ],
    popularTitle: '热门工具',
    popularSubtitle: '从你需要的任务开始。无需账号，无需安装。',
    allTools: '查看全部 38 个工具',
    popularTools: [
      { slug: 'image-compressor', label: '图片压缩' },
      { slug: 'merge-pdf', label: '合并 PDF' },
      { slug: 'json-formatter', label: 'JSON 格式化' },
      { slug: 'word-counter', label: '字数统计' },
      { slug: 'split-pdf', label: '拆分 PDF' },
      { slug: 'color-contrast-checker', label: '颜色对比度' },
    ],
    benefits: [
      {
        title: '真正的隐私',
        text: '文件在标签页内读取和处理，没有上传接口，也没有服务器副本。',
      },
      {
        title: '无需账号',
        text: '打开工具即可使用。偏好设置是可选的，只保存在浏览器中。',
      },
      {
        title: '快速透明',
        text: '静态页面，明确限制。如果无法完成转换，工具会直接说明原因。',
      },
    ],
    privacyTitle: '自己验证本地处理',
    privacyP1: '打开开发者工具，清空网络面板，然后执行一次转换。文件内容和文件名不会出现在任何请求中。',
    privacyP2: '你也可以加载页面后断开网络，再重复操作。加载工具并不等于上传文件。',
    privacyLink: '本地处理是如何工作的',
    faqTitle: '常见问题',
    faqs: [
      {
        q: '我的文件会被上传吗？',
        a: '不会。工具使用 Canvas、Web Crypto 和 pdf-lib 等浏览器 API，在标签页内处理，不会发送到服务器。',
      },
      {
        q: '真的免费吗？',
        a: '是的。除了每个工具页标注的最大文件大小外，没有付费墙、账号或每日次数限制。',
      },
      {
        q: '可以离线使用吗？',
        a: '页面和脚本缓存后，许多工具可以离线运行。首次访问仍需要网络连接。',
      },
      {
        q: '为什么有些工具只有英文？',
        a: '界面和指南最初以英文编写。我们正在增加本地化入口页面，工具中的技术标签仍使用标准英文。',
      },
    ],
    ctaTitle: '需要完成其他任务？',
    ctaText: '浏览完整目录，或了解本地处理模式如何运作。',
    ctaTools: '浏览全部工具',
    ctaPrivate: '了解隐私工具',
  },
  ar: {
    metaTitle: 'أدوات مجانية عبر الإنترنت',
    metaDescription:
      'اضغط الصور، وادمج ملفات PDF أو قسّمها، ونسّق JSON، واحسب دون رفع أي ملف. أدوات مجانية تعمل داخل المتصفح بلا حساب أو تثبيت.',
    eyebrow: '38 أداة · كل شيء يعمل داخل متصفحك',
    h1: 'أدوات مجانية لا ترفع ملفاتك إلى أي خادم.',
    lede: 'اضغط وحوّل وادمج ونسّق دون إرسال أي شيء إلى خادم. تبقى ملفاتك ونصوصك على جهازك.',
    searchPlaceholder: 'ابحث عن أداة: ضغط صورة، دمج PDF، تنسيق JSON…',
    searchButton: 'بحث',
    quickLabel: 'وصول سريع',
    quickLinks: [
      { slug: 'image-compressor', label: 'ضغط صورة' },
      { slug: 'merge-pdf', label: 'دمج PDF' },
      { slug: 'json-formatter', label: 'تنسيق JSON' },
      { slug: 'word-counter', label: 'عدّ الكلمات' },
    ],
    popularTitle: 'الأدوات الشائعة',
    popularSubtitle: 'ابدأ بالمهمة التي تحتاجها. بلا حساب وبلا تثبيت.',
    allTools: 'عرض جميع الأدوات الـ38',
    popularTools: [
      { slug: 'image-compressor', label: 'ضاغط الصور' },
      { slug: 'merge-pdf', label: 'دمج PDF' },
      { slug: 'json-formatter', label: 'منسق JSON' },
      { slug: 'word-counter', label: 'عدّاد الكلمات' },
      { slug: 'split-pdf', label: 'تقسيم PDF' },
      { slug: 'color-contrast-checker', label: 'تباين الألوان' },
    ],
    benefits: [
      {
        title: 'خصوصية حقيقية',
        text: 'يُقرأ الملف ويُعالج داخل تبويب المتصفح. لا يوجد مسار رفع ولا نسخة على خادم.',
      },
      {
        title: 'بلا حساب',
        text: 'افتح الأداة واستخدمها. التفضيلات اختيارية وتُحفظ في المتصفح فقط.',
      },
      {
        title: 'سريع وشفاف',
        text: 'صفحات ثابتة وحدود واضحة. وإذا تعذّر التحويل فستخبرك الأداة بذلك صراحة.',
      },
    ],
    privacyTitle: 'تحقق من المعالجة المحلية بنفسك',
    privacyP1: 'افتح أدوات المطور، وأفرغ لوحة الشبكة، ثم نفّذ عملية تحويل. لن يظهر محتوى الملف أو اسمه في أي طلب.',
    privacyP2: 'يمكنك أيضًا تحميل الصفحة ثم قطع الاتصال وإعادة المهمة. تحميل الأداة ليس رفعًا لملفك.',
    privacyLink: 'كيف تعمل المعالجة المحلية',
    faqTitle: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'هل تُرفع ملفاتي؟',
        a: 'لا. تستخدم الأدوات واجهات المتصفح مثل Canvas وWeb Crypto وpdf-lib، وتُعالج الملفات داخل التبويب دون إرسالها إلى خادم.',
      },
      {
        q: 'هل هي مجانية فعلًا؟',
        a: 'نعم. لا يوجد دفع أو حساب أو حد يومي، باستثناء الحد الأقصى لحجم الملف الموضح في كل أداة.',
      },
      {
        q: 'هل تعمل دون اتصال؟',
        a: 'بعد تخزين الصفحة والسكربت في الذاكرة المؤقتة، تعمل أدوات كثيرة دون اتصال. أما الزيارة الأولى فتحتاج إلى اتصال.',
      },
      {
        q: 'لماذا بعض الأدوات بالإنجليزية فقط؟',
        a: 'كُتبت الواجهة والأدلة أولًا بالإنجليزية. نضيف الآن صفحات دخول محلية، وتبقى المصطلحات التقنية بالصيغة القياسية.',
      },
    ],
    ctaTitle: 'هل تحتاج مهمة أخرى؟',
    ctaText: 'تصفّح الدليل الكامل أو اقرأ كيف تعمل المعالجة المحلية.',
    ctaTools: 'استكشف جميع الأدوات',
    ctaPrivate: 'تعرّف على الأدوات الخاصة',
  },
  vi: {
    metaTitle: 'Công cụ trực tuyến miễn phí',
    metaDescription:
      'Nén ảnh, gộp hoặc tách PDF, định dạng JSON và tính toán mà không tải tệp lên. Công cụ miễn phí chạy trong trình duyệt, không cần tài khoản.',
    eyebrow: '38 công cụ · mọi thứ chạy trong trình duyệt',
    h1: 'Công cụ trực tuyến miễn phí không tải tệp của bạn lên.',
    lede: 'Nén, chuyển đổi, gộp và định dạng mà không gửi gì lên máy chủ. Tệp và văn bản vẫn ở trên thiết bị của bạn.',
    searchPlaceholder: 'Tìm công cụ: nén ảnh, gộp PDF, định dạng JSON…',
    searchButton: 'Tìm kiếm',
    quickLabel: 'Truy cập nhanh',
    quickLinks: [
      { slug: 'image-compressor', label: 'Nén ảnh' },
      { slug: 'merge-pdf', label: 'Gộp PDF' },
      { slug: 'json-formatter', label: 'Định dạng JSON' },
      { slug: 'word-counter', label: 'Đếm từ' },
    ],
    popularTitle: 'Công cụ phổ biến',
    popularSubtitle: 'Bắt đầu với việc bạn cần. Không cần tài khoản, không cần cài đặt.',
    allTools: 'Xem tất cả 38 công cụ',
    popularTools: [
      { slug: 'image-compressor', label: 'Nén ảnh' },
      { slug: 'merge-pdf', label: 'Gộp PDF' },
      { slug: 'json-formatter', label: 'Định dạng JSON' },
      { slug: 'word-counter', label: 'Đếm từ' },
      { slug: 'split-pdf', label: 'Tách PDF' },
      { slug: 'color-contrast-checker', label: 'Độ tương phản màu' },
    ],
    benefits: [
      {
        title: 'Riêng tư thực sự',
        text: 'Tệp được đọc và xử lý ngay trong tab. Không có điểm tải lên và không có bản sao trên máy chủ.',
      },
      {
        title: 'Không cần tài khoản',
        text: 'Mở công cụ và dùng ngay. Tùy chọn là không bắt buộc và chỉ lưu trong trình duyệt.',
      },
      {
        title: 'Nhanh và minh bạch',
        text: 'Trang tĩnh và giới hạn hiển thị rõ. Nếu không thể chuyển đổi, công cụ sẽ nói rõ.',
      },
    ],
    privacyTitle: 'Tự kiểm chứng xử lý cục bộ',
    privacyP1:
      'Mở công cụ dành cho nhà phát triển, xóa bảng Network rồi thực hiện chuyển đổi. Nội dung và tên tệp không xuất hiện trong bất kỳ yêu cầu nào.',
    privacyP2:
      'Bạn cũng có thể tải trang, ngắt mạng và lặp lại thao tác. Tải công cụ không giống như tải tệp của bạn lên.',
    privacyLink: 'Cách xử lý cục bộ hoạt động',
    faqTitle: 'Câu hỏi thường gặp',
    faqs: [
      {
        q: 'Tệp của tôi có bị tải lên không?',
        a: 'Không. Công cụ dùng API trình duyệt như Canvas, Web Crypto và pdf-lib, xử lý trong tab và không gửi lên máy chủ.',
      },
      {
        q: 'Có thực sự miễn phí không?',
        a: 'Có. Không có tường phí, tài khoản hay giới hạn mỗi ngày, ngoài dung lượng tối đa ghi trên từng công cụ.',
      },
      {
        q: 'Có dùng offline được không?',
        a: 'Sau khi trang và script được lưu trong bộ nhớ đệm, nhiều công cụ vẫn chạy offline. Lần đầu vẫn cần kết nối mạng.',
      },
      {
        q: 'Vì sao một số công cụ chỉ có tiếng Anh?',
        a: 'Giao diện và hướng dẫn ban đầu được viết bằng tiếng Anh. Chúng tôi đang thêm trang giới thiệu bản địa hóa; nhãn kỹ thuật vẫn giữ chuẩn.',
      },
    ],
    ctaTitle: 'Cần việc khác?',
    ctaText: 'Xem toàn bộ danh mục hoặc đọc cách mô hình xử lý cục bộ hoạt động.',
    ctaTools: 'Khám phá mọi công cụ',
    ctaPrivate: 'Tìm hiểu công cụ riêng tư',
  },
};
