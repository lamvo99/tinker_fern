import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const PT_UI: AhatrovePolicyUi = {
  title: 'Política de Privacidade do AhaTrove',
  description:
    'O app guarda perfis infantis, progresso, notas e backups no aparelho sem contas, anúncios nem rastreamento; a rede só serve para esta política e atualizações.',
  h1: 'Política de Privacidade do AhaTrove',
  eyebrow: 'AhaTrove · Privacidade',
  lede: 'Como o AhaTrove armazena perfis infantis, progresso de leitura, diários e controles dos pais localmente, e os recursos de rede limitados usados para esta página de política e atualizações da loja.',
  meta: 'Data de vigência: 2 de janeiro de 2027 · Versão 1.1 · Aplica-se ao AhaTrove 2.3.0 para Android e Windows 10/11',
  notice: `<strong>Resumo rápido.</strong> O AhaTrove é uma biblioteca de leitura e descoberta com foco local para famílias. Perfis infantis, progresso de leitura, notas do diário, resultados de quizzes, preferências e controles dos pais ficam no armazenamento privado do aplicativo no seu dispositivo. Não há contas, anúncios, análises nem SDKs de rastreamento. O aplicativo usa a internet apenas para exibir esta política de privacidade quando solicitado e, quando instalado por uma loja, para que o Google Play ou a Microsoft Store cuidem das atualizações do aplicativo. Um pai, mãe ou responsável pode excluir perfis ou todos os dados da família a qualquer momento.`,
  home: 'Início',
  privacy: 'Privacidade',
  current: 'Política de Privacidade do AhaTrove',
  breadcrumbAria: 'Trilha de navegação',
  tocTitle: 'Nesta página',
  languageLabel: 'Idioma',
  printNote: 'A impressão mantém o texto completo da política.',
  morePolicies: `<strong>Mais políticas.</strong> Acesse o <a href="/privacy/apps">diretório de privacidade de aplicativos</a> para ver a política de cada aplicativo da TinkerFern e da XingZhuang, ou leia a <a href="/privacy">política de privacidade do site da TinkerFern</a>.`,
  allPolicies: 'Todas as políticas de privacidade de aplicativos',
};

export const PT_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Introdução e Escopo',
    html: p(
      `O AhaTrove é uma biblioteca de descoberta e leitura infantil com foco local para Android e Windows. Um pai, mãe ou responsável cria perfis infantis locais, escolhe conteúdos e rotinas adaptados à idade, e a criança lê pacotes de conhecimento selecionados, conclui atividades curtas e mantém um diário privado. Esta Política de Privacidade explica o que o AhaTrove armazena no seu dispositivo, quando o aplicativo usa uma conexão de rede e quais escolhas os pais têm sobre os dados da família.`,
      `O AhaTrove é publicado por <strong>${SITE.legalName}</strong> sob a marca TinkerFern. Esta política se aplica à versão 2.3.0 do aplicativo AhaTrove para Android e Windows 10/11. Ela é separada do site da TinkerFern; as visitas ao site e a hospedagem desta página de política são regidas pela <a href="/privacy">política de privacidade do site da TinkerFern</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Identificação do aplicativo e do publicador',
    html: table(
      'Identificação do aplicativo e do publicador do AhaTrove',
      ['Item', 'Detalhes'],
      [
        ['Aplicativo', 'AhaTrove &mdash; biblioteca de descoberta e leitura infantil com foco local'],
        ['ID do aplicativo (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Versão abrangida', '2.3.0'],
        ['Plataformas', 'Android e Windows 10/11 para desktop'],
        ['Publicador', SITE.legalName],
        [
          'Site que hospeda esta política',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Contato de privacidade', mail],
        ['Data de vigência', '2 de janeiro de 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Informações que o AhaTrove armazena no seu dispositivo',
    html:
      p(
        `Todas as informações abaixo ficam armazenadas localmente no armazenamento privado do aplicativo no dispositivo (um banco de dados SQLite local e arquivos privados). O AhaTrove não tem contas de usuário, sincronização na nuvem, servidor do publicador, publicidade nem análises.`,
      ) +
      table(
        'Informações armazenadas pelo AhaTrove',
        ['Dados', 'Como são usados', 'Saem do dispositivo?'],
        [
          [
            'Nome de exibição da criança (escolhido pelos pais), faixa etária (7&ndash;9 ou 10&ndash;12), nível de leitura e interesses',
            'Armazenado no banco de dados SQLite local para saudações, troca de perfil e seleção de conteúdo adequado à idade.',
            'Não',
          ],
          [
            'Preferências por perfil e controles dos pais',
            'Tamanho do texto, espaçamento entre linhas, leitura noturna, voz de leitura em voz alta, dicas de vocabulário, movimento reduzido, cor do avatar, conteúdo permitido e configurações de rotina armazenados localmente.',
            'Não',
          ],
          [
            'Progresso de leitura, artigos salvos, notas do diário e resultados de questionários',
            'Pontos de retomada, itens salvos da biblioteca, reflexões escritas pela criança e resumos curtos de questionários armazenados localmente para o perfil.',
            'Não',
          ],
          [
            'Atividade de leitura',
            'Segundos de leitura em primeiro plano por dia local, usados apenas para o resumo de leitura dos pais.',
            'Não',
          ],
          [
            'PIN dos pais e código de recuperação',
            'Somente hashes PBKDF2-HMAC-SHA256 com sal, sais, contagens de iterações e contadores de tentativas falhas são armazenados, nunca o PIN ou o código de recuperação em texto simples.',
            'Não',
          ],
          [
            'Preferências do aplicativo, estado da sessão da área dos pais e configurações do dispositivo',
            'Idioma do aplicativo, tema noturno, lembretes de conforto visual, chave de voz preferida, prazos de bloqueio e outras configurações armazenados localmente.',
            'Não',
          ],
          [
            'Pacotes de conteúdo, ilustrações, fotografias e registros de aprendizado',
            'Conteúdo e mídia aprovados são armazenados localmente para que a biblioteca funcione offline. Metadados de pacotes instalados e backups são mantidos no dispositivo.',
            'Não',
          ],
          [
            'Cópias instantâneas de segurança e backups',
            'Cópias instantâneas de segurança anteriores à restauração são mantidas no armazenamento privado do aplicativo. Exportações e backups são criados somente quando os pais escolhem.',
            'Somente por ação explícita dos pais',
          ],
        ],
      ) +
      p(
        `O AhaTrove não solicita data de nascimento exata, endereço residencial, localização, contatos, fotos, gravações de microfone, identificador de publicidade, endereço de e-mail ou conta. Os pais escolhem o nome de exibição e devem evitar nomes completos reais se preferirem.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Privacidade das crianças e controles dos pais',
    html: p(
      `O AhaTrove foi projetado para uso familiar com um pai, mãe ou responsável no controle. Perfis, controles de conteúdo, configurações de rotina, exportação e exclusão de dados e o link da política de privacidade ficam atrás de um bloqueio parental protegido por PIN. A experiência da criança não contém publicidade, recursos sociais, mensagens, perfis públicos, links externos no modo infantil nem compras no aplicativo.`,
      `A leitura em voz alta usa o mecanismo de fala do sistema operacional do dispositivo. O AhaTrove não grava a criança, não cria perfil de voz e não envia dados de voz ao publicador. Os pais podem escolher se um perfil infantil existe, o que ele pode ler e quando lembretes opcionais aparecem. O AhaTrove não coleta intencionalmente informações pessoais de crianças para o publicador, pois os dados da família são armazenados apenas no dispositivo e não são transmitidos ao publicador.`,
      `Se você é pai, mãe ou responsável e tem dúvidas sobre os dados de uma criança, entre em contato conosco usando a Seção 15. Como não mantemos uma cópia em servidor dos dados da família, você pode revisar, exportar ou excluir esses dados diretamente no aplicativo.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Armazenamento local, uso offline e atividade de rede',
    html: p(
      `O AhaTrove foi projetado para funcionar offline. A biblioteca, a busca, o diário, os quizzes, as experiências de descoberta e os recursos para pais funcionam com a rede desativada e não exigem conexão. O aplicativo não contém servidor operado pelo publicador, SDK de análises, SDK de relatórios de falhas nem SDK de publicidade.`,
      `Para exibir esta Política de Privacidade dentro do aplicativo, a versão Android declara a permissão padrão <code>INTERNET</code>. Essa permissão é usada somente quando um pai, mãe ou responsável abre o item Política de Privacidade no Cantinho dos Pais protegido por PIN, que carrega esta página de política de <code>www.tinkerfern.work</code> em um WebView incorporado. O WebView é restrito a páginas da TinkerFern; o aplicativo não envia perfis infantis, diários, progresso de leitura, backups ou outros dados da família ao site nem ao publicador. Nenhuma solicitação de rede é feita na inicialização do aplicativo nem durante as atividades de leitura da criança.`,
      `Quando a página de política é carregada, o provedor de hospedagem (Vercel) e a TinkerFern recebem metadados padrão da solicitação, como endereço IP, user-agent do navegador ou do aplicativo, URL solicitada e carimbo de data e hora, conforme descrito na <a href="/privacy">política de privacidade do site da TinkerFern</a>. Esta página não carrega scripts de publicidade ou de rastreamento de terceiros. No Windows, a mesma página é exibida usando o ambiente de execução Microsoft Edge WebView2, que processa os metadados padrão da solicitação conforme a declaração de privacidade da Microsoft.`,
      `Pacotes de conteúdo e backups são importados ou salvos apenas pelo seletor de arquivos do sistema operacional. O AhaTrove valida pacotes de conteúdo e backups importados antes de usá-los e rejeita caminhos de arquivo inseguros.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. Distribuição do aplicativo e atualizações da loja',
    html: p(
      `Quando o AhaTrove é instalado pelo Google Play, o aplicativo inclui o Google Play In-App Updates (Play Core) para que os pais possam verificar e instalar atualizações disponíveis pelo Google Play. A disponibilidade de atualizações, o download, a instalação e os diagnósticos relacionados são tratados pelo Google Play e pelo Google Play services conforme a <a href="https://policies.google.com/privacy">Política de Privacidade do Google</a>. O aplicativo não envia dados da família, perfis infantis ou diários ao Google para verificações de atualização. Quando o AhaTrove é instalado pela Microsoft Store ou como pacote de desktop assinado, as atualizações são gerenciadas pela Microsoft Store ou pelo instalador de pacotes do sistema operacional conforme a declaração de privacidade da Microsoft. Instalações diretas não se atualizam silenciosamente.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Leitura em voz alta e conversão de texto em fala',
    html: p(
      `A leitura em voz alta envia o texto do artigo selecionado para leitura ao mecanismo de conversão de texto em fala do sistema operacional do dispositivo (Android TextToSpeech ou síntese de fala do Windows). Dependendo do dispositivo e do mecanismo de fala instalado escolhido pelo proprietário do dispositivo, esse mecanismo pode processar o texto localmente ou usar seu próprio serviço de voz. O próprio AhaTrove não grava áudio, não mantém histórico de áudio nem envia dados de fala ao publicador. A disponibilidade de vozes depende das vozes instaladas no dispositivo.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Permissões e recursos do dispositivo',
    html: ul(
      `<strong>Internet (Android):</strong> usada somente para o WebView no aplicativo que exibe esta página de Política de Privacidade e para a funcionalidade de atualização do Google Play descrita na Seção 6.`,
      `<strong>Notificações (Android):</strong> solicitadas somente depois que os pais ativam o lembrete diário de leitura opcional (desativado por padrão). Os lembretes são agendados localmente, sem servidor de push.`,
      `<strong>Receber inicialização concluída (Android):</strong> apenas no manifesto, usada para restaurar o lembrete local opcional dos pais após reiniciar o dispositivo.`,
      `<strong>Vibrar (Android):</strong> retorno tátil opcional para interações no aplicativo e notificações.`,
      `<strong>Consulta do serviço de conversão de texto em fala (Android):</strong> apenas no manifesto, usada para conectar ao mecanismo de fala do dispositivo para leitura em voz alta.`,
      `<strong>Windows:</strong> usa os recursos de fala, notificação e WebView2 do sistema operacional; nenhuma permissão adicional do aplicativo é solicitada.`,
      `O AhaTrove não solicita permissão de armazenamento nem acesso a câmera, microfone, localização ou contatos. Os arquivos são escolhidos somente pelo seletor de arquivos do sistema.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Backups, exportações e criptografia com frase secreta',
    html: p(
      `Os pais podem exportar ou fazer backup dos dados da família para um local de sua escolha. Arquivos de backup e exportação só saem do aplicativo quando os pais os salvam ou compartilham explicitamente; o AhaTrove nunca os envia. A criptografia opcional com frase secreta protege o conteúdo do backup com derivação de chave PBKDF2-HMAC-SHA256 e AES-256-GCM. Se a frase secreta for perdida, o backup criptografado não poderá ser recuperado pelo publicador nem pelo AhaTrove. O AhaTrove não mantém uma cópia na nuvem dos dados da sua família. Arquivos externos de backup e exportação permanecem sob controle dos pais e devem ser armazenados com segurança.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Retenção e exclusão',
    html: p(
      `Os dados da família permanecem no armazenamento privado do aplicativo até que os pais os excluam. No Cantinho dos Pais protegido por PIN, você pode excluir um perfil infantil, todos os perfis ou todos os dados da família e configurações, incluindo o hash do PIN dos pais e as cópias instantâneas de segurança do aplicativo. Excluir um perfil remove seu progresso, diário, itens salvos, resultados de questionários e recursos pessoais. Arquivos externos de backup ou exportação estão fora do controle do aplicativo e não são excluídos pela exclusão no aplicativo. Desinstalar o AhaTrove ou limpar o armazenamento do aplicativo remove os dados privados do aplicativo conforme o comportamento do sistema operacional.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Segurança',
    html: p(
      `O AhaTrove depende do armazenamento privado do aplicativo, da conta do dispositivo, do bloqueio de tela e do isolamento do sistema operacional (sandbox). Os PINs dos pais e códigos de recuperação são armazenados apenas como hashes PBKDF2 com sal, e a sessão dos pais existe somente na memória, com tempo limite por inatividade e novo bloqueio ao ir para segundo plano. Pacotes de conteúdo e backups são validados antes do uso. O AhaTrove não grava nomes de crianças, notas ou configurações sensíveis em logs ou relatórios de falhas. Os backups não são criptografados, a menos que os pais definam uma frase secreta; proteja seu dispositivo e os arquivos de backup armazenados. Nenhum método de armazenamento é totalmente seguro, portanto mantenha seu dispositivo e seus backups em segurança.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Serviços e links de terceiros',
    html: p(
      `O AhaTrove não vende, aluga nem compartilha informações pessoais e não inclui SDKs de publicidade, análises, atribuição ou relatórios de falhas. As interações limitadas com terceiros são:`,
      `<strong>Google Play / Google Play services</strong> para instalação, atualizações no aplicativo e diagnósticos da loja, regidos pela <a href="https://policies.google.com/privacy">Política de Privacidade do Google</a>; <strong>TinkerFern e Vercel</strong> para hospedar esta página de política, regidos pela <a href="/privacy">política de privacidade do site da TinkerFern</a>; <strong>Microsoft Store e Microsoft Edge WebView2</strong> no Windows, regidos pela <a href="https://privacy.microsoft.com/privacystatement">declaração de privacidade da Microsoft</a>; e o <strong>mecanismo de conversão de texto em fala</strong> do dispositivo.`,
      `Esta página de política pode conter links para sites externos, como páginas de políticas do Google ou da Microsoft. Esses sites têm suas próprias práticas de privacidade. O AhaTrove não abre links externos no modo infantil; o WebView incorporado permanece em páginas da TinkerFern e links para outros hosts não são carregados dentro do aplicativo.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Suas escolhas e direitos',
    html: p(
      `Pais, mães e responsáveis podem revisar, editar e excluir dados de perfil a qualquer momento na área dos pais, exportar uma cópia portátil e escolher se lembretes, leitura em voz alta e conteúdo avançado estão disponíveis. Dependendo de onde você mora (por exemplo, sob o GDPR, UK GDPR, CCPA/CPRA, LGPD ou leis semelhantes), você pode ter direitos de acessar, corrigir, excluir, portar, restringir ou se opor ao processamento de informações pessoais e de reclamar a uma autoridade de supervisão. Como o AhaTrove armazena os dados da família apenas no seu dispositivo e o publicador não mantém cópia em servidor, essas escolhas são exercidas diretamente no aplicativo ou desinstalando o aplicativo. O publicador não vende informações pessoais nem as compartilha para publicidade comportamental entre contextos.`,
      `Se você entrar em contato com o suporte por e-mail, recebemos seu endereço de e-mail e o conteúdo da sua mensagem, usamos essas informações apenas para responder à sua solicitação e as mantemos apenas pelo tempo necessário ou exigido por lei. Não inclua dados pessoais de uma criança nos e-mails de suporte.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Alterações nesta Política de Privacidade',
    html: p(
      `Podemos atualizar esta política quando o AhaTrove mudar seus recursos, pacotes de conteúdo, permissões ou tratamento de dados. A política revisada será publicada nesta página com uma nova data de vigência e número de versão, e o link de privacidade no aplicativo abrirá a versão atual. O AhaTrove não tem conta nem lista de e-mails, portanto, revise esta página periodicamente.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Informações de contato',
    html: p(
      `Para dúvidas ou solicitações de privacidade sobre o AhaTrove, envie um e-mail para ${mail} ou use a <a href="/contact">página de contato da TinkerFern</a>. Inclua o nome do aplicativo e a plataforma para que possamos responder com precisão.`,
      `O AhaTrove é publicado sob o nome <strong>${SITE.legalName}</strong>, e esta política é hospedada pela TinkerFern em <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. Esta política descreve a implementação do AhaTrove 2.3.0 e não constitui aconselhamento jurídico.`,
    ),
  },
];
