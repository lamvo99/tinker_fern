import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const ZH_UI: AhatrovePolicyUi = {
  title: 'AhaTrove 隐私政策',
  description:
    'AhaTrove 如何在没有账号、广告或追踪的情况下将儿童档案、阅读进度、日志和备份保存在设备上，以及仅用于本政策和应用商店更新的有限网络功能。',
  h1: 'AhaTrove 隐私政策',
  eyebrow: 'AhaTrove · 隐私',
  lede: 'AhaTrove 如何在本地存储儿童档案、阅读进度、日志和家长控制，以及仅用于本政策页面和应用商店更新的有限网络功能。',
  meta: '生效日期：2027年1月2日 · 版本 1.1 · 适用于 Android 和 Windows 10/11 版 AhaTrove 2.3.0',
  notice: `<strong>概览。</strong> AhaTrove 是一款面向家庭的本地优先阅读与探索库。儿童档案、阅读进度、日志笔记、测验结果、偏好设置和家长控制均保存在设备上的应用私有存储中。应用没有账号、广告、分析或跟踪 SDK。应用仅在按需显示本隐私政策时，以及在从应用商店安装的情况下由 Google Play 或 Microsoft Store 处理应用更新时使用互联网。家长可以随时删除档案或所有家庭数据。`,
  home: '首页',
  privacy: '隐私',
  current: 'AhaTrove 隐私政策',
  breadcrumbAria: '面包屑导航',
  tocTitle: '本页目录',
  languageLabel: '语言',
  printNote: '打印时将保留政策全文。',
  morePolicies: `<strong>更多政策。</strong> 浏览 <a href="/privacy/apps">应用隐私政策目录</a>，查看所有 TinkerFern 和 XingZhuang 应用的政策，或阅读 <a href="/privacy">TinkerFern 网站隐私政策</a>。`,
  allPolicies: '所有应用隐私政策',
};

export const ZH_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. 引言与适用范围',
    html: p(
      `AhaTrove 是一款面向 Android 和 Windows 的本地优先儿童探索与阅读库。家长或监护人可在本地创建儿童档案，选择适合年龄的内容和日常安排；孩子则可以阅读精心挑选的知识包、完成简短活动并记录私人日志。本隐私政策说明 AhaTrove 在您的设备上存储哪些信息、应用何时使用网络连接，以及家长对家庭数据拥有哪些选择。`,
      `AhaTrove 由 <strong>${SITE.legalName}</strong> 以 TinkerFern 品牌发布。本政策适用于 Android 和 Windows 10/11 上的 AhaTrove 应用程序 2.3.0 版。本政策独立于 TinkerFern 网站；访问该网站以及本政策页面的托管受 <a href="/privacy">TinkerFern 网站隐私政策</a>约束。`,
    ),
  },
  {
    id: 'identification',
    heading: '2. 应用与发布者标识',
    html: table(
      'AhaTrove 应用与发布者标识',
      ['项目', '详情'],
      [
        ['应用', 'AhaTrove &mdash; 本地优先的儿童探索与阅读库'],
        ['应用 ID（Android）', '<code>com.xingzhuang.aha_trove</code>'],
        ['适用版本', '2.3.0'],
        ['平台', 'Android 和 Windows 10/11 桌面版'],
        ['发布者', SITE.legalName],
        ['托管本政策的网站', `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`],
        ['隐私联系方式', mail],
        ['生效日期', '2027年1月2日'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. AhaTrove 在您的设备上存储的信息',
    html:
      p(
        `以下所有信息均存储在设备上的应用私有存储（本地 SQLite 数据库和私有文件）中。AhaTrove 没有用户账号、云同步、发布者后端、广告或分析功能。`,
      ) +
      table(
        'AhaTrove 存储的信息',
        ['数据', '用途', '是否离开设备？'],
        [
          [
            '儿童显示名称（由家长选择）、年龄段（7&ndash;9 岁或 10&ndash;12 岁）、阅读水平和兴趣',
            '存储在本地 SQLite 数据库中，用于问候语、档案切换和适龄内容选择。',
            '否',
          ],
          [
            '各档案的偏好设置和家长控制',
            '文字大小、行距、夜间阅读、朗读语音、词汇提示、减少动态效果、头像颜色、允许的内容以及日常安排设置均存储在本地。',
            '否',
          ],
          [
            '阅读进度、已保存文章、日志笔记和测验结果',
            '继续阅读位置、已保存的图书馆条目、孩子写下的感想以及简短测验摘要均按档案存储在本地。',
            '否',
          ],
          ['阅读活动', '按本地日期统计的前台阅读秒数，仅用于家长阅读摘要。', '否'],
          [
            '家长 PIN 和恢复代码',
            '仅存储加盐的 PBKDF2-HMAC-SHA256 哈希、盐值、迭代次数和失败尝试次数，绝不存储明文 PIN 或恢复代码。',
            '否',
          ],
          [
            '应用偏好、家长验证会话状态和设备设置',
            '应用语言、夜间主题、护眼提醒、首选语音标识、锁定截止时间及其他设置均存储在本地。',
            '否',
          ],
          [
            '内容包、插图、照片和学习记录',
            '经批准的内容和媒体存储在本地，以便图书馆离线工作。已安装内容包的元数据和备份也保留在设备上。',
            '否',
          ],
          [
            '安全快照和备份',
            '恢复前安全快照保存在应用私有存储中。只有在家长主动选择时才会创建导出和备份。',
            '仅在家长明确操作时',
          ],
        ],
      ) +
      p(
        `AhaTrove 不会要求提供确切的出生日期、家庭住址、位置、联系人、照片、麦克风录音、广告标识符、电子邮件地址或账号。显示名称由家长选择；如希望保护隐私，请避免使用真实全名。`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. 儿童隐私与家长控制',
    html: p(
      `AhaTrove 专为家庭使用而设计，由家长或监护人掌控。档案、内容控制、日常安排设置、数据导出与删除以及隐私政策链接均置于受家长 PIN 保护的家长验证之后。儿童体验中不包含任何广告、社交功能、消息功能、公开档案、儿童模式下的外部链接或应用内购买。`,
      `朗读使用设备操作系统的语音引擎。AhaTrove 不会录制孩子的声音，不会建立声纹档案，也不会将语音数据发送给发布者。家长可以选择是否创建儿童档案、孩子可以阅读哪些内容以及可选提醒何时出现。由于家庭数据仅存储在设备上而不会传输给发布者，AhaTrove 不会为发布者有意收集儿童的个人信息。`,
      `如果您是家长或监护人对孩子的数据有疑问，请通过第 15 节联系我们。由于我们不保存家庭数据的服务器副本，您可以直接在应用中查看、导出或删除这些数据。`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. 本地存储、离线使用与网络活动',
    html: p(
      `AhaTrove 在设计上可离线使用。图书馆、搜索、日志、测验、探索体验和家长功能在关闭网络时均可正常运行，无需连接互联网。应用不包含由发布者运营的服务器，也不包含分析 SDK、崩溃报告 SDK 或广告 SDK。`,
      `为了在应用内显示本隐私政策，Android 版本声明了标准的 <code>INTERNET</code> 权限。该权限仅在家长打开受 PIN 保护的家长中心里的隐私政策条目时使用，此时会在内嵌 WebView 中从 <code>www.tinkerfern.work</code> 加载本政策页面。WebView 仅限于 TinkerFern 页面；应用不会将儿童档案、日志、阅读进度、备份或其他家庭数据发送到网站或发布者。应用启动时或孩子阅读活动期间不会发起任何网络请求。`,
      `加载政策页面时，托管服务提供商（Vercel）和 TinkerFern 会收到标准请求元数据，例如 IP 地址、浏览器或应用的用户代理、请求的 URL 和时间戳，详见 <a href="/privacy">TinkerFern 网站隐私政策</a>。本页面不会加载广告或第三方跟踪脚本。在 Windows 上，同一页面使用 Microsoft Edge WebView2 运行时显示，该运行时会根据 Microsoft 的隐私声明处理标准请求元数据。`,
      `内容包和备份仅通过操作系统的文件选择器导入或保存。AhaTrove 会在使用前验证导入的内容包和备份，并拒绝不安全的压缩包路径。`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. 应用分发与应用商店更新',
    html: p(
      `如果 AhaTrove 是通过 Google Play 安装的，应用会包含 Google Play 应用内更新（Play Core），以便家长通过 Google Play 检查并安装可用更新。更新可用性、下载、安装及相关诊断信息由 Google Play 和 Google Play 服务根据 <a href="https://policies.google.com/privacy">Google 隐私政策</a>处理。应用不会为检查更新而向 Google 发送家庭数据、儿童档案或日志。如果 AhaTrove 是通过 Microsoft Store 或作为已签名的桌面安装包安装的，更新由 Microsoft Store 或操作系统的包安装程序根据 Microsoft 的隐私声明进行管理。直接安装版本不会静默自动更新。`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. 朗读与文本转语音',
    html: p(
      `朗读会将选中的文章文本发送到设备操作系统的文本转语音引擎（Android TextToSpeech 或 Windows 语音合成）。取决于设备以及设备所有者选择的已安装语音引擎，该引擎可能在本地处理文本，也可能使用其自有的语音服务。AhaTrove 本身不会录音、不会保存音频历史记录，也不会将语音数据上传给发布者。语音是否可用取决于设备上已安装的语音。`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. 权限与设备功能',
    html: ul(
      `<strong>互联网（Android）：</strong>仅用于显示本隐私政策页面的应用内 WebView，以及第 6 节所述的 Google Play 更新功能。`,
      `<strong>通知（Android）：</strong>仅在家长开启可选的每日阅读提醒后才会请求（默认关闭）。提醒在本地安排，不使用推送服务器。`,
      `<strong>接收启动完成（Android）：</strong>仅清单声明，用于在设备重启后恢复家长的可选本地提醒。`,
      `<strong>振动（Android）：</strong>用于应用交互和通知的可选触觉反馈。`,
      `<strong>查询文本转语音服务（Android）：</strong>仅清单声明，用于连接设备语音引擎以进行朗读。`,
      `<strong>Windows：</strong>使用操作系统的语音、通知和 WebView2 功能；不请求任何额外的应用权限。`,
      `AhaTrove 不请求存储权限，也不访问相机、麦克风、位置或联系人。文件仅通过系统文件选择器选取。`,
    ),
  },
  {
    id: 'backups',
    heading: '9. 备份、导出与口令加密',
    html: p(
      `家长可以将家庭数据导出或备份到自选位置。备份和导出文件只有在家长明确保存或分享时才会离开应用；AhaTrove 绝不会上传这些文件。可选的口令加密使用 PBKDF2-HMAC-SHA256 密钥派生和 AES-256-GCM 保护备份内容。如果口令丢失，发布者或 AhaTrove 都无法恢复加密备份。AhaTrove 不运营您家庭数据的云端副本。外部备份和导出文件由家长自行控制，应妥善安全保存。`,
    ),
  },
  {
    id: 'retention',
    heading: '10. 保留与删除',
    html: p(
      `家庭数据会一直保留在应用私有存储中，直到家长将其删除。在受 PIN 保护的家长中心，您可以删除单个儿童档案、全部档案，或删除所有家庭数据和设置，包括家长 PIN 哈希和应用内安全快照。删除档案会移除其进度、日志、已保存条目、测验结果和个人资源。外部备份或导出文件不受应用控制，不会因应用内删除而被删除。卸载 AhaTrove 或清除其应用存储将按照操作系统的行为移除应用私有数据。`,
    ),
  },
  {
    id: 'security',
    heading: '11. 安全',
    html: p(
      `AhaTrove 依赖应用私有存储、设备账户、屏幕锁定和操作系统沙箱。家长 PIN 和恢复代码仅以加盐的 PBKDF2 哈希形式存储；家长会话仅保存在内存中，具有空闲超时，并在应用进入后台时重新锁定。内容包和备份在使用前均经过验证。AhaTrove 不会将儿童姓名、笔记或敏感设置写入日志或崩溃报告。除非家长设置口令，否则备份不会加密；请保护好您的设备和已保存的备份文件。没有任何存储方式绝对安全，因此请妥善保管您的设备和备份。`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. 第三方服务与链接',
    html: p(
      `AhaTrove 不会出售、出租或共享个人信息，也不包含广告、分析、归因或崩溃报告 SDK。有限的第三方交互包括：`,
      `用于安装、应用内更新和应用商店诊断的 <strong>Google Play / Google Play 服务</strong>，受 <a href="https://policies.google.com/privacy">Google 隐私政策</a>约束；用于托管本政策页面的 <strong>TinkerFern 和 Vercel</strong>，受 <a href="/privacy">TinkerFern 网站隐私政策</a>约束；Windows 上的 <strong>Microsoft Store 和 Microsoft Edge WebView2</strong>，受 <a href="https://privacy.microsoft.com/privacystatement">Microsoft 隐私声明</a>约束；以及设备的 <strong>文本转语音引擎</strong>。`,
      `本政策页面可能包含指向外部网站的链接，例如 Google 或 Microsoft 的政策页面。这些网站有其各自的隐私惯例。AhaTrove 不会在儿童模式下打开外部链接；内嵌 WebView 仅停留在 TinkerFern 页面，指向其他主机的链接不会在应用内加载。`,
    ),
  },
  {
    id: 'rights',
    heading: '13. 您的选择与权利',
    html: p(
      `家长和监护人可随时在家长区域查看、编辑和删除档案数据、导出可携带副本，并选择是否提供提醒、朗读和高级内容。根据您所在地区的法律（例如 GDPR、英国 GDPR、CCPA/CPRA、LGPD 或类似法律），您可能有权访问、更正、删除、迁移、限制或反对处理个人信息，并向监管机构投诉。由于 AhaTrove 仅将家庭数据存储在您的设备上，且发布者不持有服务器副本，这些选择可直接在应用中行使，或通过卸载应用来行使。发布者不会出售个人信息，也不会将其共享用于跨情境行为广告。`,
      `如果您通过电子邮件联系支持团队，我们会收到您的电子邮件地址和消息内容，仅用于回复您的请求，并仅在必要或法律要求的期限内保留。请勿在支持邮件中包含儿童的个人详细信息。`,
    ),
  },
  {
    id: 'changes',
    heading: '14. 本隐私政策的变更',
    html: p(
      `当 AhaTrove 更改其功能、内容包、权限或数据处理方式时，我们可能会更新本政策。修订后的政策将发布在本页面，并注明新的生效日期和版本号；应用内的隐私链接将打开当前版本。AhaTrove 没有账号或邮件列表，因此请定期查看本页面。`,
    ),
  },
  {
    id: 'contact',
    heading: '15. 联系方式',
    html: p(
      `如对 AhaTrove 有隐私方面的疑问或请求，请发送电子邮件至 ${mail}，或使用 <a href="/contact">TinkerFern 联系页面</a>。请注明应用名称和平台，以便我们准确回复。`,
      `AhaTrove 以 <strong>${SITE.legalName}</strong> 的名义发布，本政策由 TinkerFern 托管于 <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>。本政策描述 AhaTrove 2.3.0 的实现，不构成法律建议。`,
    ),
  },
];
