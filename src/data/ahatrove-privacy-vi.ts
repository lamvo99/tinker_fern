import { SITE } from '../config/site';
import { p, table, ul, type AhatrovePolicySection, type AhatrovePolicyUi } from './ahatrove-privacy-shared';

const mail = `<a href="mailto:${SITE.contactEmail}">${SITE.contactEmail}</a>`;

export const VI_UI: AhatrovePolicyUi = {
  title: 'Chính sách quyền riêng tư của AhaTrove',
  description:
    'AhaTrove lưu hồ sơ trẻ, tiến độ đọc, ghi chú và bản sao lưu trên thiết bị, không tài khoản, quảng cáo hay theo dõi; mạng chỉ dùng cho trang này và cập nhật.',
  h1: 'Chính sách quyền riêng tư của AhaTrove',
  eyebrow: 'AhaTrove · Quyền riêng tư',
  lede: 'Cách AhaTrove lưu hồ sơ trẻ, tiến độ đọc, nhật ký và quyền kiểm soát của phụ huynh ngay trên thiết bị, cùng các tính năng mạng hạn chế dùng cho trang chính sách này và cập nhật từ cửa hàng ứng dụng.',
  meta: 'Ngày hiệu lực: 2 tháng 1 năm 2027 · Phiên bản 1.1 · Áp dụng cho AhaTrove 2.3.0 trên Android và Windows 10/11',
  notice: `<strong>Tóm tắt nhanh.</strong> AhaTrove là thư viện đọc và khám phá ưu tiên cục bộ dành cho gia đình. Hồ sơ trẻ, tiến độ đọc, ghi chú nhật ký, kết quả đố vui, tùy chọn và quyền kiểm soát của phụ huynh được lưu trong vùng lưu trữ riêng của ứng dụng trên thiết bị. Không có tài khoản, quảng cáo, phân tích hay SDK theo dõi. Ứng dụng chỉ dùng internet để hiển thị chính sách quyền riêng tư này khi được yêu cầu và, khi cài đặt từ cửa hàng, để Google Play hoặc Microsoft Store xử lý cập nhật ứng dụng. Phụ huynh có thể xóa hồ sơ hoặc toàn bộ dữ liệu gia đình bất cứ lúc nào.`,
  home: 'Trang chủ',
  privacy: 'Quyền riêng tư',
  current: 'Chính sách quyền riêng tư của AhaTrove',
  breadcrumbAria: 'Đường dẫn điều hướng',
  tocTitle: 'Trên trang này',
  languageLabel: 'Ngôn ngữ',
  printNote: 'Khi in, toàn bộ nội dung chính sách sẽ được giữ lại.',
  morePolicies: `<strong>Chính sách khác.</strong> Xem <a href="/privacy/apps">danh mục chính sách riêng tư của ứng dụng</a> để tìm chính sách cho mọi ứng dụng TinkerFern và XingZhuang, hoặc đọc <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.`,
  allPolicies: 'Tất cả chính sách quyền riêng tư của ứng dụng',
};

export const VI_SECTIONS: AhatrovePolicySection[] = [
  {
    id: 'introduction',
    heading: '1. Giới thiệu và Phạm vi',
    html: p(
      `AhaTrove là thư viện đọc và khám phá dành cho trẻ em, ưu tiên hoạt động cục bộ trên Android và Windows. Cha mẹ hoặc người giám hộ tạo hồ sơ trẻ cục bộ, chọn nội dung và thói quen phù hợp độ tuổi; trẻ đọc các gói kiến thức được tuyển chọn, hoàn thành các hoạt động ngắn và ghi nhật ký riêng tư. Chính sách Quyền riêng tư này giải thích những gì AhaTrove lưu trên thiết bị của bạn, khi nào ứng dụng sử dụng kết nối mạng và các lựa chọn của phụ huynh đối với dữ liệu gia đình.`,
      `AhaTrove được phát hành bởi <strong>${SITE.legalName}</strong> dưới thương hiệu TinkerFern. Chính sách này áp dụng cho phiên bản ứng dụng AhaTrove 2.3.0 trên Android và Windows 10/11. Chính sách này tách biệt với trang web TinkerFern; việc truy cập trang web và lưu trữ trang chính sách này được điều chỉnh bởi <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.`,
    ),
  },
  {
    id: 'identification',
    heading: '2. Nhận diện ứng dụng và nhà phát hành',
    html: table(
      'Nhận diện ứng dụng và nhà phát hành AhaTrove',
      ['Mục', 'Chi tiết'],
      [
        ['Ứng dụng', 'AhaTrove &mdash; thư viện đọc và khám phá dành cho trẻ em, ưu tiên hoạt động cục bộ'],
        ['Mã ứng dụng (Android)', '<code>com.xingzhuang.aha_trove</code>'],
        ['Phiên bản được áp dụng', '2.3.0'],
        ['Nền tảng', 'Android và Windows 10/11 để bàn'],
        ['Nhà phát hành', SITE.legalName],
        [
          'Trang web lưu trữ chính sách này',
          `TinkerFern &mdash; <a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>`,
        ],
        ['Liên hệ về quyền riêng tư', mail],
        ['Ngày hiệu lực', '2 tháng 1 năm 2027'],
      ],
    ),
  },
  {
    id: 'information',
    heading: '3. Thông tin AhaTrove lưu trên thiết bị của bạn',
    html:
      p(
        `Tất cả thông tin bên dưới được lưu cục bộ trong vùng lưu trữ riêng của ứng dụng trên thiết bị (cơ sở dữ liệu SQLite cục bộ và các tệp riêng). AhaTrove không có tài khoản người dùng, đồng bộ đám mây, máy chủ phụ trợ của nhà phát hành, quảng cáo hay phân tích.`,
      ) +
      table(
        'Thông tin AhaTrove lưu trữ',
        ['Dữ liệu', 'Cách sử dụng', 'Rời khỏi thiết bị?'],
        [
          [
            'Tên hiển thị của trẻ (do phụ huynh chọn), nhóm tuổi (7&ndash;9 hoặc 10&ndash;12), trình độ đọc và sở thích',
            'Được lưu trong cơ sở dữ liệu SQLite cục bộ để hiển thị lời chào, chuyển hồ sơ và lựa chọn nội dung phù hợp độ tuổi.',
            'Không',
          ],
          [
            'Tùy chọn theo hồ sơ và quyền kiểm soát của phụ huynh',
            'Cỡ chữ, giãn dòng, chế độ đọc ban đêm, giọng đọc thành tiếng, gợi ý từ vựng, giảm chuyển động, màu ảnh đại diện, nội dung được phép và thiết lập thói quen được lưu cục bộ.',
            'Không',
          ],
          [
            'Tiến độ đọc, bài viết đã lưu, ghi chú nhật ký và kết quả đố vui',
            'Điểm đọc tiếp, mục thư viện đã lưu, cảm nghĩ do trẻ viết và tóm tắt đố vui ngắn được lưu cục bộ theo hồ sơ.',
            'Không',
          ],
          [
            'Hoạt động đọc',
            'Số giây đọc khi ứng dụng đang mở theo từng ngày cục bộ, chỉ dùng cho bản tóm tắt đọc dành cho phụ huynh.',
            'Không',
          ],
          [
            'Mã PIN và mã khôi phục của phụ huynh',
            'Chỉ lưu giá trị băm PBKDF2-HMAC-SHA256 có muối, muối, số vòng lặp và bộ đếm số lần thử sai, không bao giờ lưu mã PIN hoặc mã khôi phục dạng rõ.',
            'Không',
          ],
          [
            'Tùy chọn ứng dụng, trạng thái phiên cổng phụ huynh và thiết lập thiết bị',
            'Ngôn ngữ ứng dụng, giao diện ban đêm, nhắc nghỉ mắt, khóa giọng đọc ưa thích, thời hạn khóa và các thiết lập khác được lưu cục bộ.',
            'Không',
          ],
          [
            'Gói nội dung, minh họa, ảnh và bản ghi học tập',
            'Nội dung và phương tiện đã được phê duyệt được lưu cục bộ để thư viện hoạt động ngoại tuyến. Siêu dữ liệu gói đã cài và bản sao lưu được giữ trên thiết bị.',
            'Không',
          ],
          [
            'Ảnh chụp an toàn và bản sao lưu',
            'Ảnh chụp an toàn trước khi khôi phục được giữ trong vùng lưu trữ riêng của ứng dụng. Bản xuất và bản sao lưu chỉ được tạo khi phụ huynh chủ động chọn.',
            'Chỉ khi phụ huynh chủ động thực hiện',
          ],
        ],
      ) +
      p(
        `AhaTrove không yêu cầu ngày sinh chính xác, địa chỉ nhà, vị trí, danh bạ, ảnh, bản ghi âm micrô, mã nhận dạng quảng cáo, địa chỉ email hay tài khoản. Phụ huynh chọn tên hiển thị và nên tránh dùng họ tên thật nếu muốn.`,
      ),
  },
  {
    id: 'childrens-privacy',
    heading: '4. Quyền riêng tư của trẻ em và Quyền kiểm soát của phụ huynh',
    html: p(
      `AhaTrove được thiết kế để gia đình sử dụng với cha mẹ hoặc người giám hộ nắm quyền kiểm soát. Hồ sơ, kiểm soát nội dung, thiết lập thói quen, xuất và xóa dữ liệu, cùng liên kết chính sách quyền riêng tư đều nằm sau cổng phụ huynh được bảo vệ bằng mã PIN. Trải nghiệm dành cho trẻ không có quảng cáo, tính năng xã hội, nhắn tin, hồ sơ công khai, liên kết bên ngoài ở chế độ trẻ hay mua hàng trong ứng dụng.`,
      `Tính năng đọc thành tiếng sử dụng công cụ chuyển văn bản thành giọng nói của hệ điều hành trên thiết bị. AhaTrove không ghi âm trẻ, không xây dựng hồ sơ giọng nói và không gửi dữ liệu giọng nói đến nhà phát hành. Phụ huynh có thể chọn có tạo hồ sơ trẻ hay không, trẻ được phép đọc gì và khi nào hiển thị nhắc nhở tùy chọn. AhaTrove không cố ý thu thập thông tin cá nhân của trẻ em cho nhà phát hành, vì dữ liệu gia đình chỉ được lưu trên thiết bị và không được truyền đến nhà phát hành.`,
      `Nếu bạn là cha mẹ hoặc người giám hộ và có câu hỏi về dữ liệu của trẻ, hãy liên hệ với chúng tôi theo Mục 15. Vì chúng tôi không giữ bản sao trên máy chủ của dữ liệu gia đình, bạn có thể xem xét, xuất hoặc xóa dữ liệu trực tiếp trong ứng dụng.`,
    ),
  },
  {
    id: 'local-network',
    heading: '5. Lưu trữ cục bộ, Sử dụng ngoại tuyến và Hoạt động mạng',
    html: p(
      `AhaTrove hoạt động ngoại tuyến theo thiết kế. Thư viện, tìm kiếm, nhật ký, đố vui, trải nghiệm khám phá và các tính năng dành cho phụ huynh hoạt động khi tắt mạng và không cần kết nối. Ứng dụng không có máy chủ do nhà phát hành vận hành, SDK phân tích, SDK báo cáo sự cố hay SDK quảng cáo.`,
      `Để hiển thị Chính sách Quyền riêng tư này trong ứng dụng, bản dựng Android khai báo quyền <code>INTERNET</code> tiêu chuẩn. Quyền này chỉ được dùng khi phụ huynh mở mục Chính sách Quyền riêng tư trong Góc Phụ huynh được bảo vệ bằng mã PIN; mục này tải trang chính sách từ <code>www.tinkerfern.work</code> trong một WebView nhúng. WebView chỉ được giới hạn ở các trang của TinkerFern; ứng dụng không gửi hồ sơ trẻ, nhật ký, tiến độ đọc, bản sao lưu hay dữ liệu gia đình khác đến trang web hoặc nhà phát hành. Không có yêu cầu mạng nào được thực hiện khi khởi động ứng dụng hoặc trong các hoạt động đọc của trẻ.`,
      `Khi trang chính sách được tải, nhà cung cấp dịch vụ lưu trữ (Vercel) và TinkerFern nhận được siêu dữ liệu yêu cầu tiêu chuẩn như địa chỉ IP, user-agent của trình duyệt hoặc ứng dụng, URL được yêu cầu và dấu thời gian, như mô tả trong <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>. Trang này không tải quảng cáo hay tập lệnh theo dõi của bên thứ ba. Trên Windows, cùng trang này được hiển thị bằng trình xử lý Microsoft Edge WebView2, vốn xử lý siêu dữ liệu yêu cầu tiêu chuẩn theo tuyên bố quyền riêng tư của Microsoft.`,
      `Gói nội dung và bản sao lưu chỉ được nhập hoặc lưu thông qua trình chọn tệp của hệ điều hành. AhaTrove xác thực gói nội dung và bản sao lưu đã nhập trước khi sử dụng và từ chối các đường dẫn lưu trữ không an toàn.`,
    ),
  },
  {
    id: 'updates-store',
    heading: '6. Phân phối ứng dụng và Cập nhật từ cửa hàng',
    html: p(
      `Khi AhaTrove được cài từ Google Play, ứng dụng có tích hợp Google Play In-App Updates (Play Core) để phụ huynh kiểm tra và cài đặt bản cập nhật hiện có thông qua Google Play. Việc có bản cập nhật hay không, tải xuống, cài đặt và các chẩn đoán liên quan do Google Play và Google Play services xử lý theo <a href="https://policies.google.com/privacy">Chính sách Quyền riêng tư của Google</a>. Ứng dụng không gửi dữ liệu gia đình, hồ sơ trẻ hay nhật ký đến Google để kiểm tra cập nhật. Khi AhaTrove được cài từ Microsoft Store hoặc dưới dạng gói máy tính để bàn đã ký, bản cập nhật do Microsoft Store hoặc trình cài đặt gói của hệ điều hành quản lý theo tuyên bố quyền riêng tư của Microsoft. Bản cài trực tiếp không tự động cập nhật ngầm.`,
    ),
  },
  {
    id: 'speech-tts',
    heading: '7. Đọc thành tiếng và Chuyển văn bản thành giọng nói',
    html: p(
      `Tính năng đọc thành tiếng gửi văn bản bài viết được chọn để đọc đến công cụ chuyển văn bản thành giọng nói của hệ điều hành trên thiết bị (Android TextToSpeech hoặc tổng hợp giọng nói của Windows). Tùy theo thiết bị và công cụ giọng nói đã cài đặt được chủ thiết bị chọn, công cụ đó có thể xử lý văn bản cục bộ hoặc sử dụng dịch vụ giọng nói riêng của mình. Bản thân AhaTrove không ghi âm, không lưu lịch sử âm thanh và không tải dữ liệu giọng nói lên nhà phát hành. Giọng đọc khả dụng tùy thuộc vào các giọng đã cài trên thiết bị.`,
    ),
  },
  {
    id: 'permissions',
    heading: '8. Quyền và Tính năng thiết bị',
    html: ul(
      `<strong>Internet (Android):</strong> chỉ được dùng cho WebView trong ứng dụng hiển thị trang Chính sách Quyền riêng tư này và cho chức năng cập nhật Google Play được mô tả tại Mục 6.`,
      `<strong>Thông báo (Android):</strong> chỉ được yêu cầu sau khi phụ huynh bật nhắc nhở đọc hằng ngày tùy chọn (mặc định tắt). Nhắc nhở được lên lịch cục bộ, không có máy chủ đẩy.`,
      `<strong>Nhận hoàn tất khởi động (Android):</strong> chỉ khai báo trong manifest, dùng để khôi phục nhắc nhở cục bộ tùy chọn của phụ huynh sau khi thiết bị khởi động lại.`,
      `<strong>Rung (Android):</strong> phản hồi xúc giác tùy chọn cho tương tác trong ứng dụng và thông báo.`,
      `<strong>Truy vấn dịch vụ chuyển văn bản thành giọng nói (Android):</strong> chỉ khai báo trong manifest, dùng để kết nối với công cụ giọng nói của thiết bị cho tính năng đọc thành tiếng.`,
      `<strong>Windows:</strong> sử dụng khả năng giọng nói, thông báo và WebView2 của hệ điều hành; không yêu cầu thêm quyền ứng dụng nào.`,
      `AhaTrove không yêu cầu quyền lưu trữ và không truy cập máy ảnh, micrô, vị trí hay danh bạ. Tệp chỉ được chọn thông qua trình chọn tệp của hệ thống.`,
    ),
  },
  {
    id: 'backups',
    heading: '9. Bản sao lưu, Xuất dữ liệu và Mã hóa bằng cụm mật khẩu',
    html: p(
      `Phụ huynh có thể xuất hoặc sao lưu dữ liệu gia đình đến vị trí do mình chọn. Tệp sao lưu và tệp xuất chỉ rời khỏi ứng dụng khi phụ huynh chủ động lưu hoặc chia sẻ chúng; AhaTrove không bao giờ tải chúng lên. Mã hóa bằng cụm mật khẩu tùy chọn bảo vệ nội dung bản sao lưu bằng cách dẫn xuất khóa PBKDF2-HMAC-SHA256 và AES-256-GCM. Nếu mất cụm mật khẩu, bản sao lưu đã mã hóa không thể được khôi phục bởi nhà phát hành hay bởi AhaTrove. AhaTrove không vận hành bản sao dữ liệu gia đình trên đám mây. Tệp sao lưu và tệp xuất bên ngoài vẫn thuộc quyền kiểm soát của phụ huynh và nên được lưu trữ an toàn.`,
    ),
  },
  {
    id: 'retention',
    heading: '10. Lưu giữ và Xóa dữ liệu',
    html: p(
      `Dữ liệu gia đình ở trong vùng lưu trữ riêng của ứng dụng cho đến khi phụ huynh xóa. Trong Góc Phụ huynh được bảo vệ bằng mã PIN, bạn có thể xóa một hồ sơ trẻ, tất cả hồ sơ, hoặc toàn bộ dữ liệu gia đình và cài đặt, bao gồm giá trị băm mã PIN phụ huynh và ảnh chụp an toàn trong ứng dụng. Xóa hồ sơ sẽ xóa tiến độ, nhật ký, mục đã lưu, kết quả đố vui và nội dung cá nhân của hồ sơ đó. Tệp sao lưu hoặc tệp xuất bên ngoài nằm ngoài tầm kiểm soát của ứng dụng và không bị xóa khi xóa trong ứng dụng. Gỡ cài đặt AhaTrove hoặc xóa dữ liệu ứng dụng sẽ xóa dữ liệu riêng của ứng dụng theo hành vi của hệ điều hành.`,
    ),
  },
  {
    id: 'security',
    heading: '11. Bảo mật',
    html: p(
      `AhaTrove dựa vào vùng lưu trữ riêng của ứng dụng, tài khoản thiết bị, khóa màn hình và hộp cát của hệ điều hành. Mã PIN và mã khôi phục của phụ huynh chỉ được lưu dưới dạng giá trị băm PBKDF2 có muối, và phiên phụ huynh chỉ tồn tại trong bộ nhớ, có thời hạn hết phiên khi không hoạt động và tự khóa lại khi ứng dụng chạy nền. Gói nội dung và bản sao lưu được xác thực trước khi sử dụng. AhaTrove không ghi tên trẻ, ghi chú hay thiết lập nhạy cảm vào nhật ký hoặc báo cáo sự cố. Bản sao lưu không được mã hóa trừ khi phụ huynh đặt cụm mật khẩu; hãy bảo vệ thiết bị và các tệp sao lưu đã lưu. Không có phương thức lưu trữ nào an toàn tuyệt đối, vì vậy hãy giữ thiết bị và bản sao lưu của bạn an toàn.`,
    ),
  },
  {
    id: 'third-parties',
    heading: '12. Dịch vụ và Liên kết của bên thứ ba',
    html: p(
      `AhaTrove không bán, cho thuê hay chia sẻ thông tin cá nhân và không tích hợp SDK quảng cáo, phân tích, quy kết hay báo cáo sự cố. Các tương tác hạn chế với bên thứ ba gồm:`,
      `<strong>Google Play / Google Play services</strong> để cài đặt, cập nhật trong ứng dụng và chẩn đoán cửa hàng, theo <a href="https://policies.google.com/privacy">Chính sách Quyền riêng tư của Google</a>; <strong>TinkerFern và Vercel</strong> để lưu trữ trang chính sách này, theo <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>; <strong>Microsoft Store và Microsoft Edge WebView2</strong> trên Windows, theo <a href="https://privacy.microsoft.com/privacystatement">tuyên bố quyền riêng tư của Microsoft</a>; và <strong>công cụ chuyển văn bản thành giọng nói</strong> của thiết bị.`,
      `Trang chính sách này có thể chứa liên kết đến các trang bên ngoài như trang chính sách của Google hoặc Microsoft. Các trang đó có cách xử lý quyền riêng tư riêng. AhaTrove không mở liên kết bên ngoài ở chế độ trẻ; WebView nhúng chỉ ở lại các trang của TinkerFern và các liên kết đến máy chủ khác không được tải trong ứng dụng.`,
    ),
  },
  {
    id: 'rights',
    heading: '13. Lựa chọn và Quyền của bạn',
    html: p(
      `Cha mẹ và người giám hộ có thể xem xét, chỉnh sửa và xóa dữ liệu hồ sơ bất cứ lúc nào trong khu vực phụ huynh, xuất bản sao có thể chuyển giao và chọn xem nhắc nhở, đọc thành tiếng và nội dung nâng cao có khả dụng hay không. Tùy theo nơi bạn sống (ví dụ theo GDPR, UK GDPR, CCPA/CPRA, LGPD hoặc các luật tương tự), bạn có thể có quyền truy cập, chỉnh sửa, xóa, chuyển dữ liệu, hạn chế hoặc phản đối việc xử lý thông tin cá nhân, và khiếu nại với cơ quan giám sát. Vì AhaTrove chỉ lưu dữ liệu gia đình trên thiết bị của bạn và nhà phát hành không giữ bản sao trên máy chủ, các lựa chọn đó được thực hiện trực tiếp trong ứng dụng hoặc bằng cách gỡ cài đặt ứng dụng. Nhà phát hành không bán thông tin cá nhân hoặc chia sẻ chúng cho quảng cáo hành vi xuyên ngữ cảnh.`,
      `Nếu bạn liên hệ bộ phận hỗ trợ qua email, chúng tôi nhận được địa chỉ email và nội dung tin nhắn của bạn, chỉ sử dụng chúng để trả lời yêu cầu của bạn và chỉ lưu giữ trong thời gian cần thiết hoặc theo luật định. Không đưa thông tin cá nhân của trẻ vào email hỗ trợ.`,
    ),
  },
  {
    id: 'changes',
    heading: '14. Thay đổi đối với Chính sách Quyền riêng tư này',
    html: p(
      `Chúng tôi có thể cập nhật chính sách này khi AhaTrove thay đổi tính năng, gói nội dung, quyền hoặc cách xử lý dữ liệu. Chính sách sửa đổi sẽ được công bố trên trang này với ngày hiệu lực và số phiên bản mới, và liên kết quyền riêng tư trong ứng dụng sẽ mở phiên bản hiện hành. AhaTrove không có tài khoản hay danh sách gửi thư, vì vậy vui lòng xem lại trang này định kỳ.`,
    ),
  },
  {
    id: 'contact',
    heading: '15. Thông tin liên hệ',
    html: p(
      `Đối với câu hỏi hoặc yêu cầu về quyền riêng tư liên quan đến AhaTrove, hãy gửi email đến ${mail} hoặc dùng <a href="/contact">trang liên hệ của TinkerFern</a>. Vui lòng ghi rõ tên ứng dụng và nền tảng để chúng tôi có thể trả lời chính xác.`,
      `AhaTrove được phát hành dưới tên <strong>${SITE.legalName}</strong>, và chính sách này được TinkerFern lưu trữ tại <a href="https://www.tinkerfern.work/privacy/ahatrove">www.tinkerfern.work/privacy/ahatrove</a>. Chính sách này mô tả triển khai AhaTrove 2.3.0 và không phải là tư vấn pháp lý.`,
    ),
  },
];
