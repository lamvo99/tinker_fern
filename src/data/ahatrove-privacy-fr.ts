import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const FR_UI: AhatrovePolicyUi = {
  title: 'Politique de confidentialité d’AhaTrove',
  description:
    'Comment AhaTrove garde profils enfants, progression et notes sur l’appareil, sans compte, pub ni suivi ; le réseau sert à cette page et aux mises à jour.',
  h1: 'Politique de confidentialité d’AhaTrove',
  eyebrow: 'AhaTrove · Confidentialité',
  lede: 'Comment AhaTrove stocke localement les profils enfants, la progression de lecture, les journaux et les contrôles parentaux, ainsi que les fonctions réseau limitées utilisées pour cette page de politique et les mises à jour des boutiques.',
  meta: 'Date d’entrée en vigueur : 2 janvier 2027 · Version 1.1 · S’applique à AhaTrove 2.3.0 pour Android et Windows 10/11',
  notice: `<strong>En bref.</strong> AhaTrove est une bibliothèque locale de lecture et de découverte pour les familles. Les profils enfants, la progression de lecture, les notes du journal, les résultats des quiz, les préférences et les contrôles parentaux restent dans le stockage privé de l&rsquo;application sur votre appareil. Il n&rsquo;y a aucun compte, aucune publicité, aucun outil d&rsquo;analyse et aucun SDK de suivi. L&rsquo;application utilise Internet uniquement pour afficher cette politique de confidentialité à la demande et, lorsqu&rsquo;elle est installée depuis une boutique, pour laisser Google Play ou le Microsoft Store gérer les mises à jour. Un parent peut supprimer les profils ou toutes les données de la famille à tout moment.`,
  home: 'Accueil',
  privacy: 'Confidentialité',
  current: 'Politique de confidentialité d’AhaTrove',
  breadcrumbAria: 'Fil d’Ariane',
  tocTitle: 'Sur cette page',
  languageLabel: 'Langue',
  printNote: 'L’impression conserve l’intégralité du texte de la politique.',
  morePolicies: `<strong>Autres politiques.</strong> Consultez l&rsquo;<a href="/privacy/apps">annuaire des politiques de confidentialité des applications</a> pour toutes les applications TinkerFern et XingZhuang, ou lisez la <a href="/privacy">politique de confidentialité du site TinkerFern</a>.`,
  allPolicies: 'Toutes les politiques de confidentialité des applications',
};

export const FR_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Introduction et champ d’application',
    html: p(
      `AhaTrove est une bibliothèque locale de découverte et de lecture pour enfants sur Android et Windows. Un parent ou tuteur crée des profils enfants locaux, choisit des contenus et des routines adaptés à l&rsquo;âge, et l&rsquo;enfant lit des dossiers de connaissances sélectionnés, réalise de courtes activités et tient un journal privé. La présente politique de confidentialité explique ce qu&rsquo;AhaTrove stocke sur votre appareil, quand l&rsquo;application utilise une connexion réseau et les choix dont les parents disposent concernant les données de la famille.`,
      `AhaTrove est édité par <strong>${SITE.legalName}</strong> sous la marque TinkerFern. Cette politique s&rsquo;applique à la version 2.3.0 de l&rsquo;application AhaTrove sur Android et Windows 10/11. Elle est distincte du site TinkerFern ; les visites du site et l&rsquo;hébergement de cette page de politique sont couverts par la <a href="/privacy">politique de confidentialité du site TinkerFern</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Identification de l’application et de l’éditeur',
    html: table(
      'Identification de l’application AhaTrove et de l’éditeur',
      ['Élément', 'Détails'],
      [
        ['Application', 'AhaTrove &mdash; bibliothèque locale de découverte et de lecture pour enfants'],
        ['ID de l’application (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Version couverte', '2.3.0'],
        ['Plateformes', 'Android et Windows 10/11 pour ordinateur'],
        ['Éditeur', SITE.legalName],
        [
          'Site hébergeant cette politique',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Contact confidentialité', mail],
        ['Date d’entrée en vigueur', '2 janvier 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Informations qu’AhaTrove stocke sur votre appareil',
    html:
      p(
        `Toutes les informations ci-dessous sont stockées localement dans le stockage privé de l&rsquo;application sur l&rsquo;appareil (une base de données SQLite locale et des fichiers privés). AhaTrove n&rsquo;a pas de comptes utilisateurs, de synchronisation cloud, de backend d&rsquo;éditeur, de publicité ni d&rsquo;analyse.`,
      ) +
      table(
        'Informations stockées par AhaTrove',
        ['Données', 'Utilisation', 'Quitte l’appareil ?'],
        [
          [
            'Nom d’affichage de l’enfant (choisi par le parent), tranche d’âge (7&ndash;9 ou 10&ndash;12), niveau de lecture et centres d’intérêt',
            'Stockés dans la base de données SQLite locale pour les salutations, le changement de profil et la sélection de contenus adaptés à l&rsquo;âge.',
            'Non',
          ],
          [
            'Préférences par profil et contrôles parentaux',
            'Taille du texte, interligne, lecture de nuit, voix de lecture à voix haute, aide au vocabulaire, mouvement réduit, couleur d&rsquo;avatar, contenus autorisés et paramètres de routine stockés localement.',
            'Non',
          ],
          [
            'Progression de lecture, articles enregistrés, notes du journal et résultats des quiz',
            'Points de reprise, entrées de bibliothèque enregistrées, réflexions rédigées par l&rsquo;enfant et courts résumés de quiz stockés localement pour le profil.',
            'Non',
          ],
          [
            'Activité de lecture',
            'Secondes de lecture au premier plan par jour local, utilisées uniquement pour le résumé de lecture des parents.',
            'Non',
          ],
          [
            'PIN parental et code de récupération',
            'Seuls des hachages salés PBKDF2-HMAC-SHA256, des sels, des nombres d&rsquo;itérations et des compteurs de tentatives échouées sont stockés, jamais le PIN ni le code de récupération en clair.',
            'Non',
          ],
          [
            'Préférences de l’application, état de la session parentale et réglages de l’appareil',
            'Langue de l&rsquo;application, thème nocturne, rappels de confort visuel, clé de voix préférée, délais de verrouillage et autres réglages stockés localement.',
            'Non',
          ],
          [
            'Dossiers de contenu, illustrations, photographies et enregistrements d’apprentissage',
            'Les contenus et médias approuvés sont stockés localement pour que la bibliothèque fonctionne hors ligne. Les métadonnées des dossiers installés et les sauvegardes restent sur l&rsquo;appareil.',
            'Non',
          ],
          [
            'Instantanés de sécurité et sauvegardes',
            'Les instantanés de sécurité antérieurs à une restauration sont conservés dans le stockage privé de l&rsquo;application. Les exports et sauvegardes ne sont créés que lorsqu&rsquo;un parent choisit de les créer.',
            'Uniquement sur action explicite du parent',
          ],
        ],
      ) +
      p(
        `AhaTrove ne demande pas de date de naissance exacte, d&rsquo;adresse postale, de localisation, de contacts, de photos, d&rsquo;enregistrements au microphone, d&rsquo;identifiant publicitaire, d&rsquo;adresse e-mail ni de compte. Les parents choisissent le nom d&rsquo;affichage et devraient éviter les vrais noms complets s&rsquo;ils le préfèrent.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Confidentialité des enfants et contrôles parentaux',
    html: p(
      `AhaTrove est conçu pour un usage familial sous le contrôle d&rsquo;un parent ou d&rsquo;un tuteur. Les profils, les contrôles de contenu, les réglages de routine, l&rsquo;export et la suppression des données, ainsi que le lien vers la politique de confidentialité sont placés derrière un verrou parental protégé par un PIN parental. L&rsquo;expérience de l&rsquo;enfant ne contient aucune publicité, aucune fonction sociale, aucune messagerie, aucun profil public, aucun lien externe en mode enfant et aucun achat intégré.`,
      `La lecture à voix haute utilise le moteur de synthèse vocale du système d&rsquo;exploitation de l&rsquo;appareil. AhaTrove n&rsquo;enregistre pas l&rsquo;enfant, ne crée pas de profil vocal et n&rsquo;envoie aucune donnée vocale à l&rsquo;éditeur. Les parents choisissent si un profil enfant existe, ce qu&rsquo;il peut lire et quand des rappels facultatifs apparaissent. AhaTrove ne collecte pas sciemment de données personnelles concernant des enfants pour l&rsquo;éditeur, car les données de la famille sont stockées uniquement sur l&rsquo;appareil et ne sont pas transmises à l&rsquo;éditeur.`,
      `Si vous êtes parent ou tuteur et avez une question sur les données d&rsquo;un enfant, contactez-nous via la section 15. Comme nous ne détenons aucune copie serveur des données de la famille, vous pouvez les consulter, les exporter ou les supprimer directement dans l&rsquo;application.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Stockage local, utilisation hors ligne et activité réseau',
    html: p(
      `AhaTrove est conçu hors ligne par principe. La bibliothèque, la recherche, le journal, les quiz, les expériences de découverte et les fonctions parentales fonctionnent lorsque le réseau est désactivé et ne nécessitent aucune connexion. L&rsquo;application ne contient aucun serveur exploité par l&rsquo;éditeur, aucun SDK d&rsquo;analyse, aucun SDK de rapport de plantage ni aucun SDK publicitaire.`,
      `Pour afficher cette politique de confidentialité dans l&rsquo;application, la version Android déclare l&rsquo;autorisation standard <code>INTERNET</code>. Cette autorisation est utilisée uniquement lorsqu&rsquo;un parent ouvre l&rsquo;élément Politique de confidentialité dans l&rsquo;Espace parents protégé par PIN, qui charge cette page de politique depuis <code>www.tinkerfern.work</code> dans un WebView intégré. Le WebView est limité aux pages TinkerFern ; l&rsquo;application n&rsquo;envoie ni profils enfants, ni journaux, ni progression de lecture, ni sauvegardes, ni autres données de la famille au site ou à l&rsquo;éditeur. Aucune requête réseau n&rsquo;est effectuée au démarrage de l&rsquo;application ni pendant les activités de lecture de l&rsquo;enfant.`,
      `Lorsque la page de politique est chargée, l&rsquo;hébergeur (Vercel) et TinkerFern reçoivent des métadonnées de requête standard telles que l&rsquo;adresse IP, l&rsquo;agent utilisateur du navigateur ou de l&rsquo;application, l&rsquo;URL demandée et l&rsquo;horodatage, comme décrit dans la <a href="/privacy">politique de confidentialité du site TinkerFern</a>. Cette page ne charge aucun script publicitaire ni aucun script de suivi tiers. Sous Windows, la même page est affichée à l&rsquo;aide du runtime Microsoft Edge WebView2, qui traite les métadonnées de requête standard conformément à la déclaration de confidentialité de Microsoft.`,
      `Les dossiers de contenu et les sauvegardes sont importés ou enregistrés uniquement au moyen du sélecteur de fichiers du système d&rsquo;exploitation. AhaTrove valide les dossiers de contenu et les sauvegardes importés avant de les utiliser et rejette les chemins d&rsquo;archive dangereux.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. Distribution de l’application et mises à jour des boutiques',
    html: p(
      `Lorsqu&rsquo;AhaTrove est installé depuis Google Play, l&rsquo;application inclut Google Play In-App Updates (Play Core) afin qu&rsquo;un parent puisse rechercher et installer les mises à jour disponibles via Google Play. La disponibilité des mises à jour, le téléchargement, l&rsquo;installation et les diagnostics associés sont gérés par Google Play et les services Google Play conformément à la <a href="https://policies.google.com/privacy">politique de confidentialité de Google</a>. L&rsquo;application n&rsquo;envoie à Google ni données de la famille, ni profils enfants, ni journaux pour les vérifications de mise à jour. Lorsqu&rsquo;AhaTrove est installé depuis le Microsoft Store ou en tant que package de bureau signé, les mises à jour sont gérées par le Microsoft Store ou le programme d&rsquo;installation de packages du système d&rsquo;exploitation conformément à la déclaration de confidentialité de Microsoft. Les versions installées directement ne se mettent pas à jour silencieusement.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Lecture à voix haute et synthèse vocale',
    html: p(
      `La lecture à voix haute envoie le texte de l&rsquo;article sélectionné pour la lecture au moteur de synthèse vocale du système d&rsquo;exploitation de l&rsquo;appareil (Android TextToSpeech ou synthèse vocale Windows). Selon l&rsquo;appareil et le moteur vocal installé choisi par le propriétaire de l&rsquo;appareil, ce moteur peut traiter le texte localement ou recourir à son propre service vocal. AhaTrove lui-même n&rsquo;enregistre aucun audio, ne conserve aucun historique audio et ne téléverse aucune donnée vocale vers l&rsquo;éditeur. La disponibilité des voix dépend des voix installées sur l&rsquo;appareil.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Autorisations et fonctions de l’appareil',
    html: ul(
      `<strong>Internet (Android) :</strong> utilisé uniquement pour le WebView intégré qui affiche cette page de politique de confidentialité et pour la fonctionnalité de mise à jour Google Play décrite à la section 6.`,
      `<strong>Notifications (Android) :</strong> demandées uniquement après qu&rsquo;un parent a activé le rappel de lecture quotidien facultatif (désactivé par défaut). Les rappels sont planifiés localement, sans serveur de notifications push.`,
      `<strong>Recevoir le démarrage terminé (Android) :</strong> déclaré uniquement dans le manifeste, utilisé pour restaurer un rappel local facultatif du parent après un redémarrage de l&rsquo;appareil.`,
      `<strong>Vibreur (Android) :</strong> retour haptique facultatif pour les interactions avec l&rsquo;application et les notifications.`,
      `<strong>Interrogation du service de synthèse vocale (Android) :</strong> déclarée uniquement dans le manifeste, utilisée pour se connecter au moteur vocal de l&rsquo;appareil pour la lecture à voix haute.`,
      `<strong>Windows :</strong> utilise les fonctions de synthèse vocale, de notification et WebView2 du système d&rsquo;exploitation ; aucune autorisation supplémentaire n&rsquo;est demandée par l&rsquo;application.`,
      `AhaTrove ne demande aucune autorisation de stockage et n&rsquo;accède ni à la caméra, ni au microphone, ni à la localisation, ni aux contacts. Les fichiers sont choisis uniquement via le sélecteur de fichiers du système.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Sauvegardes, exports et chiffrement par phrase secrète',
    html: p(
      `Un parent peut exporter ou sauvegarder les données de la famille vers l&rsquo;emplacement de son choix. Les fichiers de sauvegarde et d&rsquo;export ne quittent l&rsquo;application que lorsque le parent les enregistre ou les partage explicitement ; AhaTrove ne les téléverse jamais. Le chiffrement facultatif par phrase secrète protège le contenu des sauvegardes avec la dérivation de clé PBKDF2-HMAC-SHA256 et AES-256-GCM. En cas de perte de la phrase secrète, la sauvegarde chiffrée ne peut être récupérée ni par l&rsquo;éditeur ni par AhaTrove. AhaTrove n&rsquo;exploite aucune copie cloud de vos données familiales. Les fichiers de sauvegarde et d&rsquo;export externes restent sous le contrôle du parent et doivent être conservés en lieu sûr.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Conservation et suppression',
    html: p(
      `Les données de la famille restent dans le stockage privé de l&rsquo;application jusqu&rsquo;à ce qu&rsquo;un parent les supprime. Dans l&rsquo;Espace parents protégé par PIN, vous pouvez supprimer un seul profil enfant, tous les profils ou toutes les données et paramètres de la famille, y compris le hachage du PIN parental et les instantanés de sécurité intégrés à l&rsquo;application. La suppression d&rsquo;un profil efface sa progression, son journal, ses éléments enregistrés, ses résultats de quiz et ses ressources personnelles. Les fichiers de sauvegarde ou d&rsquo;export externes échappent au contrôle de l&rsquo;application et ne sont pas supprimés par la suppression dans l&rsquo;application. La désinstallation d&rsquo;AhaTrove ou l&rsquo;effacement de son stockage d&rsquo;application supprime les données privées de l&rsquo;application selon le comportement du système d&rsquo;exploitation.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Sécurité',
    html: p(
      `AhaTrove s&rsquo;appuie sur le stockage privé de l&rsquo;application, le compte de l&rsquo;appareil, le verrouillage de l&rsquo;écran et le bac à sable du système d&rsquo;exploitation. Les PIN parentaux et les codes de récupération sont stockés uniquement sous forme de hachages PBKDF2 salés, et la session parentale existe uniquement en mémoire, avec un délai d&rsquo;inactivité et un reverrouillage lors du passage en arrière-plan. Les dossiers de contenu et les sauvegardes sont validés avant utilisation. AhaTrove n&rsquo;écrit ni noms d&rsquo;enfants, ni notes, ni paramètres sensibles dans les journaux ou les rapports de plantage. Les sauvegardes ne sont pas chiffrées sauf si le parent définit une phrase secrète ; protégez votre appareil et les fichiers de sauvegarde enregistrés. Aucune méthode de stockage n&rsquo;est totalement sûre ; gardez donc votre appareil et vos sauvegardes en sécurité.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Services et liens tiers',
    html: p(
      `AhaTrove ne vend, ne loue ni ne partage d&rsquo;informations personnelles et n&rsquo;inclut aucun SDK publicitaire, d&rsquo;analyse, d&rsquo;attribution ou de rapport de plantage. Les interactions limitées avec des tiers sont les suivantes :`,
      `<strong>Google Play / services Google Play</strong> pour l&rsquo;installation, les mises à jour intégrées et les diagnostics de la boutique, régis par la <a href="https://policies.google.com/privacy">politique de confidentialité de Google</a> ; <strong>TinkerFern et Vercel</strong> pour l&rsquo;hébergement de cette page de politique, régis par la <a href="/privacy">politique de confidentialité du site TinkerFern</a> ; le <strong>Microsoft Store et Microsoft Edge WebView2</strong> sous Windows, régis par la <a href="https://privacy.microsoft.com/privacystatement">déclaration de confidentialité de Microsoft</a> ; et le <strong>moteur de synthèse vocale</strong> de l&rsquo;appareil.`,
      `Cette page de politique peut contenir des liens vers des sites externes tels que les pages de politique de Google ou de Microsoft. Ces sites appliquent leurs propres pratiques de confidentialité. AhaTrove n&rsquo;ouvre aucun lien externe en mode enfant ; le WebView intégré reste sur les pages TinkerFern et les liens vers d&rsquo;autres hôtes ne sont pas chargés dans l&rsquo;application.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Vos choix et vos droits',
    html: p(
      `Les parents et tuteurs peuvent consulter, modifier et supprimer les données d&rsquo;un profil à tout moment dans l&rsquo;espace parents, exporter une copie portable et choisir si les rappels, la lecture à voix haute et les contenus avancés sont disponibles. Selon le lieu où vous résidez (par exemple en vertu du RGPD, du UK GDPR, du CCPA/CPRA, de la LGPD ou de lois similaires), vous pouvez disposer de droits d&rsquo;accès, de rectification, d&rsquo;effacement, de portabilité, de limitation ou d&rsquo;opposition au traitement de vos informations personnelles, ainsi que du droit d&rsquo;introduire une réclamation auprès d&rsquo;une autorité de contrôle. Comme AhaTrove stocke les données de la famille uniquement sur votre appareil et que l&rsquo;éditeur n&rsquo;en détient aucune copie serveur, ces choix s&rsquo;exercent directement dans l&rsquo;application ou en désinstallant celle-ci. L&rsquo;éditeur ne vend pas d&rsquo;informations personnelles et ne les partage pas à des fins de publicité comportementale intercontextuelle.`,
      `Si vous contactez le support par e-mail, nous recevons votre adresse e-mail et le contenu de votre message, les utilisons uniquement pour répondre à votre demande et les conservons uniquement le temps nécessaire ou requis par la loi. N&rsquo;incluez pas de détails personnels concernant un enfant dans les e-mails adressés au support.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Modifications de la présente politique de confidentialité',
    html: p(
      `Nous pouvons mettre à jour cette politique lorsque AhaTrove modifie ses fonctionnalités, ses dossiers de contenu, ses autorisations ou le traitement des données. La politique révisée sera publiée sur cette page avec une nouvelle date d&rsquo;entrée en vigueur et un nouveau numéro de version, et le lien de confidentialité intégré à l&rsquo;application ouvrira la version en vigueur. AhaTrove ne dispose ni de compte ni de liste de diffusion ; veuillez donc consulter cette page périodiquement.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Coordonnées',
    html: p(
      `Pour toute question ou demande relative à la confidentialité d&rsquo;AhaTrove, écrivez à ${mail} ou utilisez la <a href="/contact">page de contact de TinkerFern</a>. Veuillez indiquer le nom de l&rsquo;application et la plateforme afin que nous puissions répondre avec précision.`,
      `AhaTrove est publié sous le nom <strong>${SITE.legalName}</strong>, et cette politique est hébergée par TinkerFern à l&rsquo;adresse <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. Cette politique décrit la mise en œuvre d&rsquo;AhaTrove 2.3.0 et ne constitue pas un avis juridique.`,
    ),
  },
];
