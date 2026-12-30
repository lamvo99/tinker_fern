import { SITE } from '../config/site';
import { flag, note, ol, p, table, ul, type PolicySection } from './civimorph-privacy-shared';

const email = SITE.contactEmail;
const mail = `<a href="mailto:${email}">${email}</a>`;
const googlePrivacy = '<a href="https://policies.google.com/privacy">Chính sách quyền riêng tư của Google</a>';
const partnerSites =
  '<a href="https://policies.google.com/technologies/partner-sites">Cách Google sử dụng thông tin từ các trang web hoặc ứng dụng dùng dịch vụ của Google</a>';
const admobDisclosure =
  '<a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Công bố dữ liệu Google AdMob trên Google Play</a>';
const dataSafety =
  '<a href="https://support.google.com/googleplay/android-developer/answer/10787469">Hướng dẫn An toàn dữ liệu của Google Play</a>';
const familiesPolicy =
  '<a href="https://support.google.com/googleplay/android-developer/answer/9893335">Chính sách Gia đình của Google Play</a>';
const familiesSdk =
  '<a href="https://support.google.com/googleplay/android-developer/answer/9900633">Danh sách SDK quảng cáo tự chứng nhận dành cho Gia đình của Google Play</a>';

export const VI_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Giới thiệu và phạm vi',
    html: [
      p(
        'Chính sách quyền riêng tư này giải thích cách dữ liệu cá nhân được xử lý khi bạn chơi <strong>Civimorph: Merge &amp; Evolve</strong> ("Civimorph", "Trò chơi", "chúng tôi") trên Android thông qua Google Play. Chính sách áp dụng cho phiên bản 2.0.0 trước khi phát hành và cấu hình tích hợp Google Play dự kiến được bật trước khi phát hành: Google Play Games Services (tùy chọn), Google Play Billing cho giao dịch mua Pro một lần và Google Mobile Ads (AdMob) cùng quản lý sự đồng ý Google UMP cho phiên bản miễn phí.',
      ),
      p(
        'Chính sách này không áp dụng cho toàn bộ trang web TinkerFern, các ứng dụng khác của TinkerFern (như Batchlume hoặc Namerly), hoặc trang web và ứng dụng của bên thứ ba. Lượt truy cập trang web này được điều chỉnh bởi <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>. Civimorph là trò chơi một người chơi có thể chơi ngoại tuyến: nhà phát hành không vận hành máy chủ và không có hệ thống tài khoản trò chơi.',
      ),
      note(
        'Tình trạng bản nháp.',
        'Đây là bản nháp để chủ dự án xem xét. Tài liệu <strong>CHƯA SẴN SÀNG CÔNG BỐ</strong> cho đến khi mọi mục trong Mục 55 được giải quyết và xác minh. Các nội dung cần chủ dự án xác nhận trong chính sách được đánh dấu "Chủ dự án cần xác nhận".',
      ),
    ].join(''),
  },
  {
    id: 'controller',
    title: 'Nhà phát hành, bên kiểm soát và nhận dạng pháp lý',
    html: [
      p(
        'Đối với hoạt động xử lý do chúng tôi chỉ đạo trong chính sách này, bên kiểm soát là nhà phát hành Civimorph. TinkerFern là trang web và thương hiệu lưu trữ chính sách này; trên trang web này, TinkerFern được thể hiện là thương hiệu của XingZhuang. Nhà phát hành chịu trách nhiệm về thư từ hỗ trợ gửi đến địa chỉ liên hệ dưới đây.',
      ),
      table(
        'Thông tin nhận dạng nhà phát hành và bên kiểm soát Civimorph',
        ['Hạng mục', 'Chi tiết'],
        [
          ['Ứng dụng', 'Civimorph: Merge &amp; Evolve (tên dự án nội bộ: Nightside)'],
          ['Nền tảng', 'Android, phân phối qua Google Play'],
          ['Thương hiệu và trang web', 'TinkerFern (tinkerfern.work), được thể hiện là thương hiệu của XingZhuang'],
          [
            'Pháp nhân và địa chỉ đã đăng ký',
            `${flag('Chủ dự án cần xác nhận:')} tên pháp nhân đã đăng ký, địa chỉ kinh doanh đã đăng ký và thẩm quyền tài phán của nhà phát hành Civimorph chưa được xác nhận để công bố.`,
          ],
          ['Liên hệ quyền riêng tư', mail],
          [
            'Đại diện tại EU/UK và DPO',
            `${flag('Chủ dự án cần xác nhận:')} chưa có đại diện tại EU, đại diện tại Vương quốc Anh hoặc Cán bộ bảo vệ dữ liệu (DPO) được chỉ định hoặc xác nhận. Chủ dự án phải đánh giá xem Điều 27 GDPR, yêu cầu tương ứng của Vương quốc Anh hoặc một DPO có bắt buộc hay không.`,
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'contact',
    title: 'Thông tin liên hệ và yêu cầu về quyền riêng tư',
    html: [
      p(
        `Câu hỏi và yêu cầu về quyền riêng tư có thể gửi đến ${mail} với tiêu đề "Civimorph Privacy Request". Bạn cũng có thể dùng <a href="/contact">trang liên hệ của TinkerFern</a>. Chúng tôi phản hồi trong các thời hạn pháp luật hiện hành yêu cầu.`,
      ),
      ul(
        'Không gửi mật khẩu, thông tin thẻ thanh toán hoặc tài khoản ngân hàng, số giấy tờ tùy thân, thông tin sức khỏe hoặc dữ liệu nhạy cảm khác qua email.',
        'Chúng tôi không vận hành hệ thống tài khoản trò chơi nên không thể nhận dạng bạn từ tên người chơi hoặc hồ sơ Play Games. Các yêu cầu liên quan đến thư từ hỗ trợ được xử lý theo địa chỉ email bạn đã dùng để gửi.',
        'Yêu cầu liên quan đến dữ liệu do Google nắm giữ (Google Play Games, giao dịch mua trên Google Play, dữ liệu quảng cáo của Google) nên được gửi đến Google bằng các công cụ nêu tại Mục 40 đến 43. Chúng tôi sẽ giúp chỉ ra cơ chế phù hợp của Google.',
        `${flag('Chủ dự án cần xác nhận:')} xác nhận rằng hộp thư này được theo dõi thường xuyên cho các yêu cầu về quyền riêng tư và xóa dữ liệu trước khi công bố chính sách này.`,
      ),
    ].join(''),
  },
  {
    id: 'summary',
    title: 'Tóm tắt các thực tiễn chính',
    html: [
      ul(
        '<strong>Không có máy chủ hay tài khoản của nhà phát hành.</strong> Trò chơi không có đăng ký, đăng nhập, máy chủ nội bộ, cơ sở dữ liệu hay bảng xếp hạng do nhà phát hành vận hành. Chúng tôi không nhận tiến trình chơi của bạn.',
        '<strong>Dữ liệu cục bộ.</strong> Tiến trình, cài đặt, bộ đếm, cờ Pro và bản sao lưu xung đột (nếu có) được lưu trong bộ nhớ riêng của ứng dụng trên thiết bị (Mục 9).',
        '<strong>Đám mây Play Games tùy chọn.</strong> Nếu bạn đăng nhập, bản lưu và thành tựu được lưu trong tài khoản Google Play Games của bạn. Trò chơi không yêu cầu tên người chơi, ảnh đại diện, email hoặc danh sách bạn bè (Mục 13).',
        '<strong>Giao dịch mua Pro.</strong> Google Play xử lý giao dịch mua một lần. Trò chơi chỉ lưu cờ Pro cục bộ và không bao giờ thấy thông tin thanh toán của bạn (Mục 12).',
        '<strong>Quảng cáo.</strong> Phiên bản miễn phí dùng Google AdMob với sự đồng ý qua Google UMP. SDK Google Mobile Ads có thể thu thập và chia sẻ mã nhận dạng thiết bị, địa chỉ IP (vị trí gần đúng), tương tác với quảng cáo và dữ liệu chẩn đoán theo mô tả của Google. Không có quảng cáo banner và Pro sẽ tắt quảng cáo (Mục 15 đến 21).',
        '<strong>Không có SDK phân tích hay báo lỗi của nhà phát hành.</strong> Trò chơi không bao gồm Firebase Analytics, Crashlytics, Sentry, SDK quy kết hay SDK đo lường nào khác của nhà phát hành (Mục 22 và 23).',
        '<strong>Lựa chọn của bạn.</strong> Xóa toàn bộ tiến trình trong Cài đặt, thay đổi lựa chọn quyền riêng tư quảng cáo khi được hiển thị, dùng điều khiển quảng cáo của Android và Google, hoặc liên hệ chúng tôi (Mục 18 và 40 đến 48).',
        `<strong>Trẻ em và đối tượng mục tiêu.</strong> Giả định hiện tại là đối tượng từ 13 tuổi trở lên; ${flag('chủ dự án cần xác nhận')} và màn hình kiểm tra độ tuổi chưa được triển khai (Mục 29 đến 31).`,
        `<strong>Bản nháp.</strong> ${flag('Chính sách này CHƯA SẴN SÀNG CÔNG BỐ')} cho đến khi vượt qua cổng công bố tại Mục 55.`,
      ),
    ].join(''),
  },
  {
    id: 'identification',
    title: 'Nhận dạng ứng dụng, phiên bản và phạm vi',
    html: [
      table(
        'Thông tin nhận dạng ứng dụng Civimorph',
        ['Hạng mục', 'Chi tiết'],
        [
          ['Tên trò chơi', 'Civimorph: Merge &amp; Evolve'],
          ['Tên dự án nội bộ', '<code>Nightside</code> (có thể xuất hiện trong tệp kỹ thuật và tài liệu phát triển)'],
          [
            'Phiên bản áp dụng',
            `${flag('2.0.0')} bản dựng trước phát hành và cấu hình 2.0.0 chính thức được mô tả trong bản nháp này`,
          ],
          ['Nền tảng', 'Android, phân phối qua Google Play'],
          [
            'Mã ứng dụng',
            `<code>com.example.nightside</code> trong các thiết lập trước phát hành hiện tại. ${flag('Chủ dự án cần xác nhận:')} tên gói chính thức phải được xác nhận trước khi phát hành và không nên coi là cuối cùng.`,
          ],
          ['Phiên bản chính sách và ngày hiệu lực', 'Phiên bản 1.0-draft, hiệu lực ngày 30 tháng 12 năm 2026'],
          ['Ngôn ngữ', 'Tiếng Anh và tiếng Việt'],
        ],
      ),
      p(
        `Bản dựng trước phát hành hiện tại chưa bao gồm các plugin Play Games, Billing hoặc AdMob/UMP chính thức và đang dùng mã quảng cáo giữ chỗ (<code>is_real: false</code>). Chính sách này mô tả cấu hình chính thức phải được cài đặt, gán mã thật và xác minh trên thiết bị trước khi công bố. ${flag('Chủ dự án cần xác nhận:')} phiên bản SDK, mã nhận dạng và xác minh trên thiết bị của bản phát hành.`,
      ),
    ].join(''),
  },
  {
    id: 'definitions',
    title: 'Định nghĩa',
    html: [
      table(
        'Các thuật ngữ dùng trong chính sách này',
        ['Thuật ngữ', 'Ý nghĩa'],
        [
          [
            'Dữ liệu cá nhân',
            'Thông tin liên quan đến một cá nhân được xác định hoặc có thể xác định, theo định nghĩa của pháp luật bảo vệ dữ liệu hiện hành.',
          ],
          [
            'Dữ liệu cục bộ',
            'Các tệp được lưu trong bộ nhớ riêng của ứng dụng trên thiết bị, mà nhà phát hành không thể truy cập từ xa.',
          ],
          ['Play Games Services', 'Dịch vụ Google tùy chọn dùng cho đăng nhập, bản lưu trò chơi và thành tựu.'],
          ['Google Play Billing', 'Dịch vụ Google xử lý giao dịch mua Pro một lần.'],
          [
            'AdMob / SDK Google Mobile Ads',
            'SDK quảng cáo của Google dùng để yêu cầu và hiển thị quảng cáo trong phiên bản miễn phí.',
          ],
          [
            'UMP',
            'Google User Messaging Platform, dùng để thu thập và quản lý sự đồng ý quảng cáo và lựa chọn quyền riêng tư khi pháp luật yêu cầu.',
          ],
          [
            'Pro',
            'Giao dịch mua trong ứng dụng một lần, không tiêu hao, tùy chọn, mở khóa nội dung trò chơi bổ sung, loại bỏ quảng cáo và mở khóa các tính năng khác được liệt kê.',
          ],
          ['Dữ liệu lưu', 'Tệp nén chứa tiến trình chơi và siêu dữ liệu liên quan (Mục 10).'],
        ],
      ),
    ].join(''),
  },
  {
    id: 'data-overview',
    title: 'Tổng quan dữ liệu chúng tôi xử lý và mục đích',
    html: [
      p(
        'Bảng dưới đây tóm tắt các nhóm dữ liệu liên quan khi bạn chơi, bên chịu trách nhiệm, mục đích sử dụng và nơi lưu trữ. Chi tiết và thời hạn lưu trữ được trình bày trong các mục sau.',
      ),
      table(
        'Tổng quan nhóm dữ liệu, mục đích và bên nhận',
        ['Dữ liệu', 'Ví dụ', 'Mục đích', 'Bên xử lý / nơi lưu trữ'],
        [
          [
            'Dữ liệu lưu cục bộ',
            'Tiến trình chơi, thời đại văn minh, tài nguyên, công trình, định luật, di vật, phát minh, thời gian chơi, mã bản lưu ngẫu nhiên, mã thiết bị ngẫu nhiên, thời điểm lưu, giá trị tiến trình.',
            'Lưu và khôi phục tiến trình, kể cả quyết định khi xung đột bản lưu đám mây.',
            'Bạn và Trò chơi; chỉ lưu trong bộ nhớ riêng của ứng dụng trên thiết bị. Có thể được đưa vào bản lưu Play Games nếu bạn đăng nhập.',
          ],
          [
            'Cài đặt và bộ đếm cục bộ',
            'Tùy chọn âm thanh, rung, chuyển động, tương phản, tiết kiệm pin; ngôn ngữ; bước hướng dẫn; bộ nhớ đệm thành tựu cục bộ; bộ đếm tăng tốc và quảng cáo theo ngày; thời điểm quảng cáo toàn màn hình gần nhất.',
            'Ghi nhớ lựa chọn của bạn, tiếp tục hướng dẫn và áp dụng giới hạn quảng cáo, tăng tốc theo ngày.',
            'Bạn và Trò chơi; chỉ lưu trong <code>local.cfg</code> tại bộ nhớ riêng của ứng dụng.',
          ],
          [
            'Cờ quyền lợi Pro',
            'Giá trị đúng/sai ghi nhận rằng Google Play báo bạn đã sở hữu giao dịch Pro.',
            'Mở khóa Pro và giữ Pro khi ngoại tuyến qua các lần mở ứng dụng.',
            'Bạn và Trò chơi; lưu trong <code>entitlement.cfg</code> trên thiết bị. Hồ sơ giao dịch vẫn do Google Play nắm giữ.',
          ],
          [
            'Tài khoản và thành tựu Play Games',
            'Xác thực tài khoản Google do Play Games xử lý; bản lưu chứa dữ liệu lưu; mở khóa 20 thành tựu.',
            'Lưu đám mây tùy chọn, xử lý xung đột và thành tựu.',
            'Google Play Games Services và tài khoản Google của bạn. Nhà phát hành không nhận tên, ảnh đại diện hay email của bạn.',
          ],
          [
            'Thông tin giao dịch mua',
            'Mã sản phẩm, trạng thái giao dịch, mã token giao dịch, trạng thái xác nhận, hồ sơ đơn hàng do Google Play nắm giữ.',
            'Xử lý thanh toán, xác nhận và khôi phục giao dịch Pro.',
            'Google Play. Trò chơi chuyển mã token giao dịch cho Google để xác nhận và không lưu lại. Hồ sơ đơn hàng có thể hiển thị cho nhà phát hành trong Play Console để hỗ trợ, hoàn tiền và kế toán.',
          ],
          [
            'Dữ liệu quảng cáo',
            'Địa chỉ IP (vị trí gần đúng), mã nhận dạng thiết bị hoặc quảng cáo (như AAID), mã bộ ứng dụng, tương tác với quảng cáo và ứng dụng, dữ liệu chẩn đoán.',
            'Phân phối và đo lường quảng cáo, giới hạn tần suất, phòng chống gian lận và lạm dụng, tôn trọng lựa chọn đồng ý.',
            'SDK Google Mobile Ads, Google và các đối tác quảng cáo theo chính sách của Google. Nhà phát hành chỉ nhận báo cáo quảng cáo tổng hợp.',
          ],
          [
            'Thư từ hỗ trợ',
            'Địa chỉ email, nội dung tin nhắn, tệp đính kèm và tiêu đề email bạn gửi cho chúng tôi.',
            'Trả lời câu hỏi, báo lỗi và yêu cầu về quyền riêng tư.',
            'Nhà cung cấp hộp thư và nhà phát hành. ' +
              flag('Chủ dự án cần xác nhận:') +
              ' nhà cung cấp hộp thư và thời hạn lưu trữ.',
          ],
          [
            'Lượt truy cập trang web',
            'Dữ liệu kỹ thuật và lượt xem trang tổng hợp không dùng cookie cho tinkerfern.work, theo chính sách quyền riêng tư của trang web TinkerFern.',
            'Lưu trữ và vận hành trang chính sách này và trang web.',
            'Hạ tầng trang web TinkerFern theo <a href="/privacy">chính sách quyền riêng tư của trang web</a>.',
          ],
        ],
        { rowHeader: true },
      ),
    ].join(''),
  },
  {
    id: 'legal-bases',
    title: 'Cơ sở pháp lý cho việc xử lý',
    html: [
      p(
        'Khi GDPR, UK GDPR hoặc FADP của Thụy Sĩ áp dụng, chúng tôi dựa vào các cơ sở pháp lý dưới đây cho hoạt động xử lý do chúng tôi chỉ đạo. Google mô tả cơ sở pháp lý cho hoạt động xử lý của mình trong các chính sách của Google.',
      ),
      table(
        'Cơ sở pháp lý cho hoạt động xử lý do chúng tôi chỉ đạo',
        ['Hoạt động xử lý', 'Cơ sở pháp lý chính'],
        [
          [
            'Cung cấp Trò chơi, lưu dữ liệu và cài đặt trên thiết bị',
            'Thực hiện hợp đồng hoặc các bước theo yêu cầu của bạn trước khi dùng Trò chơi (Điều 6(1)(b) GDPR).',
          ],
          [
            'Khôi phục và bảo đảm giao dịch Pro',
            'Thực hiện hợp đồng (Điều 6(1)(b) GDPR); tuân thủ nghĩa vụ pháp lý về kế toán khi áp dụng.',
          ],
          [
            'Đăng nhập Play Games, lưu đám mây và thành tựu tùy chọn',
            'Các bước theo yêu cầu để cung cấp tính năng tùy chọn bạn bật (Điều 6(1)(b) GDPR) hoặc sự đồng ý khi pháp luật yêu cầu.',
          ],
          [
            'Quảng cáo và mã nhận dạng hay dữ liệu thiết bị dựa trên sự đồng ý',
            'Sự đồng ý (Điều 6(1)(a) GDPR) khi pháp luật yêu cầu và được thu thập qua biểu mẫu Google UMP; ngoài ra là cơ sở pháp lý của riêng Google cho hoạt động xử lý của Google.',
          ],
          [
            'Giới hạn tần suất quảng cáo, bảo mật, phòng chống gian lận và lạm dụng',
            'Lợi ích hợp pháp (Điều 6(1)(f) GDPR) trong việc vận hành Trò chơi an toàn và bền vững, được cân bằng với quyền của bạn.',
          ],
          [
            'Phản hồi yêu cầu hỗ trợ và quyền riêng tư',
            'Lợi ích hợp pháp trong việc hỗ trợ người dùng và tuân thủ yêu cầu, hoặc các bước theo yêu cầu của bạn; sự đồng ý nếu bạn cung cấp thông tin tùy chọn.',
          ],
          [
            'Tuân thủ nghĩa vụ pháp lý, thuế và tiêu dùng',
            'Nghĩa vụ pháp lý (Điều 6(1)(c) GDPR) hoặc lợi ích hợp pháp khi không có nghĩa vụ cụ thể.',
          ],
        ],
      ),
      ul(
        'Chúng tôi không dự định xử lý dữ liệu thuộc loại đặc biệt và không dùng dữ liệu của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể.',
        'Khi việc xử lý dựa trên sự đồng ý, bạn có thể rút lại sự đồng ý bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý đã diễn ra trước đó. Trong Trò chơi, hãy dùng Cài đặt → Lựa chọn quyền riêng tư quảng cáo khi mục này được hiển thị, hoặc các điều khiển của Android và Google tại Mục 18.',
        'Khi việc xử lý dựa trên lợi ích hợp pháp, bạn có thể phản đối bất cứ lúc nào bằng cách liên hệ chúng tôi; chúng tôi sẽ dừng lại trừ khi có lý do hợp pháp thuyết phục hoặc nghĩa vụ pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'local-data',
    title: 'Dữ liệu được lưu cục bộ trên thiết bị của bạn',
    html: [
      p(
        'Trò chơi lưu các tệp sau trong bộ nhớ riêng của ứng dụng (<code>user://</code> trong Godot, ánh xạ tới bộ nhớ riêng của ứng dụng trên Android). Ứng dụng khác không thể đọc bộ nhớ này và nhà phát hành không thể truy cập từ xa. Sao lưu Android bị tắt cho Trò chơi (<code>allowBackup=false</code> và sao lưu dữ liệu bị tắt trong thiết lập xuất bản).',
      ),
      table(
        'Các tệp cục bộ do Trò chơi lưu',
        ['Tệp', 'Nội dung và mục đích', 'Khi nào bị xóa'],
        [
          [
            '<code>save.dat</code>',
            'Tiến trình chơi hiện tại và siêu dữ liệu, được nén và kiểm tra tính toàn vẹn (Mục 10).',
            'Xóa toàn bộ tiến trình, xóa dữ liệu ứng dụng hoặc gỡ cài đặt.',
          ],
          [
            '<code>save.dat.bak</code>',
            'Bản lưu trước đó được giữ tự động trước khi bản lưu mới thay thế.',
            'Bị thay thế ở lần lưu sau; bị xóa khi xóa dữ liệu ứng dụng hoặc gỡ cài đặt.',
          ],
          [
            '<code>local.cfg</code>',
            'Cài đặt, ngôn ngữ, bước hướng dẫn, nhật ký đã xem, bộ nhớ đệm thành tựu cục bộ, thời điểm đồng bộ gần nhất, bộ đếm quảng cáo/tăng tốc theo ngày, thời điểm quảng cáo toàn màn hình gần nhất, mã thiết bị cục bộ ngẫu nhiên và mã bản lưu đã đồng bộ gần nhất.',
            'Xóa dữ liệu ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại cài đặt, mã thiết bị và bộ đếm theo ngày.',
          ],
          [
            '<code>entitlement.cfg</code>',
            'Cờ Pro đúng/sai cục bộ.',
            'Xóa dữ liệu ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại cờ này.',
          ],
          [
            '<code>conflict/*.dat</code>',
            'Bản sao lưu được tạo khi giải quyết xung đột giữa bản lưu cục bộ và đám mây hoặc khi không đọc được bản lưu đám mây.',
            'Chỉ được dọn khi một bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, tồn tại đến khi xóa dữ liệu ứng dụng hoặc gỡ cài đặt (Mục 14).',
          ],
          [
            '<code>fake_cloud.dat</code>',
            'Tệp đám mây giả chỉ dùng cho phát triển trên máy tính và kiểm thử, không dùng trong bản phát hành Android.',
            'Chỉ tồn tại trong môi trường phát triển.',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'save-data',
    title: 'Dữ liệu lưu và tiến trình chơi',
    html: [
      p(
        'Tệp lưu dùng định dạng <code>NSV2</code>: 4 byte nhận dạng, 32 byte giá trị toàn vẹn SHA-256 và JSON nén gzip. Kích thước tối đa sau khi giải nén được chấp nhận là 1 MiB. Giá trị toàn vẹn phát hiện lỗi hỏng dữ liệu ngoài ý muốn; đây không phải mã hóa và không phải tính năng chống giả mạo hay bảo mật.',
      ),
      ul(
        'Trạng thái trò chơi: thời đại văn minh, thành phố và công trình, tài nguyên, định luật, di vật, phát minh, thống kê, số vũ trụ và trạng thái liên quan đến tiến trình.',
        'Siêu dữ liệu: mã bản lưu ngẫu nhiên (<code>uid</code>), mã thiết bị cục bộ ngẫu nhiên (<code>device</code>), thời điểm lưu, tổng số giây chơi, thời đại văn minh, số lượt, số vũ trụ và giá trị tiến trình <code>k</code>.',
        'Tệp lưu không chứa tên, địa chỉ email, danh bạ, ảnh, vị trí chính xác hay mã quảng cáo của bạn. Tệp không được tải lên cho nhà phát hành; chỉ được tải lên bản lưu Google Play Games của bạn nếu bạn đăng nhập và đồng bộ đám mây đang hoạt động.',
      ),
    ].join(''),
  },
  {
    id: 'settings-data',
    title: 'Cài đặt, tùy chọn và mã nhận dạng cục bộ',
    html: [
      p(
        'Trò chơi lưu cài đặt (nhạc, hiệu ứng âm thanh, rung, giảm chuyển động, bảng tương phản cao, tiết kiệm pin và ngôn ngữ), tiến độ hướng dẫn, nhật ký đã xem cục bộ, bộ nhớ đệm thành tựu cục bộ, thời điểm đồng bộ đám mây gần nhất, bộ đếm tăng tốc và quảng cáo theo ngày và thời điểm quảng cáo toàn màn hình gần nhất trong <code>local.cfg</code>. Các giá trị này chỉ dùng trên thiết bị để ghi nhớ lựa chọn của bạn và áp dụng các giới hạn quảng cáo, tăng tốc tại Mục 16.',
      ),
      p(
        'Ở lần chạy đầu tiên, Trò chơi tạo mã nhận dạng thiết bị cục bộ ngẫu nhiên từ 8 byte ngẫu nhiên (16 ký tự thập lục phân) và lưu trong <code>local.cfg</code>. Mã này không bắt nguồn từ tên, tài khoản Google, Android ID, IMEI, địa chỉ MAC hay mã quảng cáo của bạn. Mã chỉ dùng để phân biệt các thiết bị khi quyết định cách hợp nhất bản lưu cục bộ và bản lưu đám mây. Xóa toàn bộ tiến trình giữ lại mã này và cài đặt của bạn; xóa dữ liệu ứng dụng hoặc gỡ cài đặt sẽ xóa chúng.',
      ),
    ].join(''),
  },
  {
    id: 'purchase-data',
    title: 'Giao dịch mua, bộ nhớ quyền lợi và dữ liệu thanh toán',
    html: [
      p(
        'Trong bản phát hành Android chính thức, giao dịch mua Pro một lần được Google Play Billing xử lý với mã sản phẩm <code>nightside_pro</code> (mã sản phẩm nội bộ). Sản phẩm không tiêu hao và không bao giờ bị tiêu hao. Trò chơi truy vấn thông tin sản phẩm và giao dịch hiện có, bắt đầu quy trình mua của Google Play khi bạn chọn mua, xác nhận giao dịch và kiểm tra lại giao dịch khi kết nối và khi bạn quay lại Trò chơi để có thể khôi phục Pro. Giá hiển thị trên Android do Google Play cung cấp; giá giả lập trên máy tính không dùng khi phát hành.',
      ),
      ul(
        'Trò chơi không bao giờ nhận hoặc lưu thẻ thanh toán, tài khoản ngân hàng hay địa chỉ thanh toán của bạn. Google Play xử lý thanh toán.',
        'Mã token giao dịch do Google Play trả về được chuyển cho Google để xác nhận và không được Trò chơi lưu lại. Trò chơi chỉ lưu cờ Pro đúng/sai trong <code>entitlement.cfg</code>.',
        'Nếu truy vấn giao dịch thành công cho thấy sản phẩm không còn thuộc sở hữu của bạn (ví dụ sau khi hoàn tiền hoặc thu hồi), Trò chơi xóa cờ Pro cục bộ. Yêu cầu hoàn tiền do Google Play và nhà phát hành xử lý theo chính sách của Google Play.',
        'Google Play lưu hồ sơ đơn hàng và giao dịch theo chính sách và nghĩa vụ pháp lý của Google. Nhà phát hành có thể thấy thông tin đơn hàng trong Play Console (như mã đơn hàng, thời điểm mua, sản phẩm, email hoặc khu vực của người mua và trạng thái hoàn tiền) để hỗ trợ, hoàn tiền và kế toán. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' xác nhận liệu dữ liệu đơn hàng trong Play Console có được xuất hoặc lưu nơi khác hay không và thời hạn lưu trữ.',
        'Xóa toàn bộ tiến trình không xóa Pro; Trò chơi giữ cờ Pro và Google Play vẫn là nơi xác định giao dịch mua.',
      ),
    ].join(''),
  },
  {
    id: 'play-games',
    title: 'Dịch vụ Google Play Games',
    html: [
      p(
        'Đăng nhập Google Play Games Services là tùy chọn. Bạn có thể chơi mà không đăng nhập; khi đó không có bản lưu trò chơi hay thành tựu nào được gửi đến Google. Khi bạn đăng nhập, bản phát hành chính thức dùng Google Play Games Services cho bản lưu trò chơi và thành tựu.',
      ),
      ul(
        'Bản lưu trò chơi: bản lưu có tên <code>nightside_main</code>, phần mô tả hiển thị giá trị tiến trình theo định dạng <code>K x.xx</code>, và giá trị tiến trình là tổng thời gian chơi tính bằng giây. Nội dung bản lưu chính là tệp <code>NSV2</code> mô tả tại Mục 10, bao gồm mã bản lưu và mã thiết bị ngẫu nhiên.',
        'Thành tựu: Trò chơi định nghĩa 20 thành tựu logic (ví dụ <code>ach_fire</code>, <code>ach_smart</code>, <code>ach_type6</code> và <code>ach_legacy</code>) và mở khóa chúng trong Google Play Games. Yêu cầu mở khóa được thử lại sau khi đăng nhập khi cần.',
        'Trò chơi không yêu cầu hoặc lưu tên người chơi, mã người chơi, ảnh đại diện, địa chỉ email hay danh sách bạn bè Play Games của bạn. Google xử lý xác thực tài khoản và lưu bản lưu, thành tựu theo ' +
          googlePrivacy +
          '. Thành tựu và thông tin hồ sơ có thể hiển thị với người khác tùy theo cài đặt Google Play Games của bạn.',
        'Bạn có thể đăng xuất Play Games trong Trò chơi hoặc trong ứng dụng Google Play Games / cài đặt Android. Tính năng đám mây ngừng hoạt động khi đăng xuất; chơi cục bộ vẫn tiếp tục.',
      ),
    ].join(''),
  },
  {
    id: 'cloud-sync',
    title: 'Đồng bộ đám mây, xử lý xung đột và bản sao lưu',
    html: [
      p(
        'Nếu bạn đăng nhập Play Games, Trò chơi đồng bộ bản lưu cục bộ với bản lưu trò chơi sau khi đăng nhập, khi ứng dụng chuyển xuống nền và định kỳ trong lúc chơi (tối đa khoảng 5 phút một lần). Bản lưu cục bộ được ghi sau các hành động quan trọng và định kỳ khi chơi; bản lưu trước được giữ làm <code>save.dat.bak</code>.',
      ),
      ul(
        'Khi bản lưu cục bộ và bản lưu đám mây đều chứa tiến trình độc lập, Trò chơi hiển thị màn hình xung đột và hỏi bạn giữ bản lưu cục bộ hay bản lưu đám mây. Bản bị loại bỏ được ghi vào <code>user://conflict/</code> làm bản sao lưu cục bộ.',
        'Nếu không thể giải mã bản lưu đám mây (ví dụ bị hỏng hoặc được ghi bởi phiên bản mới hơn), Trò chơi không ghi đè lên bản đó; Trò chơi lưu bản sao lưu cục bộ và thử lại sau.',
        'Bản sao lưu xung đột chỉ lưu trên thiết bị và không bao giờ được tải lên. Chúng chỉ được dọn khi một bản sao lưu mới được tạo và bản cũ đã quá 30 ngày. Xóa toàn bộ tiến trình không xóa các bản sao lưu xung đột hiện có; xóa dữ liệu ứng dụng hoặc gỡ cài đặt sẽ xóa chúng. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' quyết định có xóa bản sao lưu xung đột ngay khi Xóa toàn bộ tiến trình và bổ sung cơ chế dọn theo thời gian hay không.',
      ),
    ].join(''),
  },
  {
    id: 'admob',
    title: 'Quảng cáo và Google AdMob',
    html: [
      p(
        'Phiên bản miễn phí của Trò chơi hiển thị quảng cáo qua SDK Google Mobile Ads (AdMob) cùng quản lý sự đồng ý Google UMP trong bản phát hành chính thức. Quảng cáo bị tắt cho người dùng Pro và không hiển thị khi Pro đang hoạt động. Quảng cáo chỉ bắt đầu sau khi bạn hoàn thành thời đại văn minh đầu tiên (hoặc khi điều kiện này đã đạt được lúc khởi chạy) và bạn không phải người dùng Pro. Nếu bạn mua Pro trong cùng phiên mà quảng cáo đã bắt đầu, Trò chơi ngừng tải và hiển thị quảng cáo ngay lập tức, nhưng SDK Google Mobile Ads có thể đã được khởi tạo trước đó trong phiên đó.',
      ),
      p(
        'SDK quảng cáo của Google có thể thu thập và chia sẻ các nhóm dữ liệu được mô tả trong ' +
          admobDisclosure +
          ' và ' +
          googlePrivacy +
          ' của Google, bao gồm địa chỉ IP (có thể suy ra vị trí gần đúng), tương tác trong ứng dụng và với quảng cáo, thông tin chẩn đoán, mã nhận dạng thiết bị hoặc quảng cáo như Android advertising ID (AAID) và mã bộ ứng dụng. Google dùng dữ liệu này cho quảng cáo, phân tích, phòng chống gian lận và lạm dụng, theo mô tả thêm tại ' +
          partnerSites +
          '. Nhà phát hành không nhận trực tiếp dữ liệu này và chỉ thấy báo cáo tổng hợp trong AdMob.',
      ),
      p(
        'Cấu hình chính thức đặt xếp hạng nội dung quảng cáo tối đa là PG. Không dùng quảng cáo banner. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' cài đặt plugin AdMob chính thức, thay mã giữ chỗ bằng mã ứng dụng và mã đơn vị quảng cáo AdMob thật, đặt <code>is_real=true</code> trong cả hai tệp cấu hình AdMob và xác minh bản phát hành chính thức. Bản dựng trước phát hành hiện tại dùng mã giữ chỗ và không phục vụ quảng cáo thật.',
      ),
    ].join(''),
  },
  {
    id: 'ad-formats',
    title: 'Định dạng quảng cáo, vị trí, tần suất và Pro',
    html: [
      table(
        'Định dạng quảng cáo, vị trí và giới hạn',
        ['Định dạng', 'Vị trí và cách kích hoạt', 'Giới hạn và quy tắc'],
        [
          [
            'Có thưởng (tùy chọn)',
            '<code>away_double</code>: nút tùy chọn trong hộp thoại chào mừng trở lại để nhân đôi phần thưởng khi vắng mặt bằng cách xem quảng cáo có thưởng.',
            'Do người dùng chủ động, tối đa một lần cho mỗi hộp thoại vắng mặt. Phần thưởng chỉ được trao khi Google báo quảng cáo đã xem xong và đạt điều kiện nhận thưởng; đóng sớm hoặc quảng cáo lỗi không trao thưởng và không tiêu mất cơ hội.',
          ],
          [
            'Có thưởng (tùy chọn)',
            '<code>boost</code>: nút tùy chọn trong hộp thoại tăng tốc để nhận một lượt tăng tốc bằng cách xem quảng cáo có thưởng.',
            'Do người dùng chủ động, tối đa 6 lượt tăng tốc mỗi ngày theo lịch cục bộ; số lượng lưu trong <code>local.cfg</code>. Quảng cáo lỗi không trao thưởng.',
          ],
          [
            'Xen kẽ',
            'Chỉ hiển thị tại điểm dừng tự nhiên: sau khi đóng hộp thoại dự thảo (lựa chọn dân sự), hoặc sau khi đóng hộp thoại luật mới của thời đại vừa đạt.',
            'Yêu cầu tổng thời gian chơi ít nhất 20 phút, ít nhất 10 phút kể từ quảng cáo toàn màn hình trước đó (có thưởng hoặc xen kẽ), và tối đa 4 quảng cáo xen kẽ mỗi ngày theo lịch cục bộ. Bỏ qua khi khủng hoảng đang hoạt động còn 2 lượt trở xuống, khi khởi chạy ứng dụng, trong lúc hiển thị cổng Pro hoặc chuyển thời đại, và bất cứ khi nào Pro đang hoạt động.',
          ],
          ['Banner', 'Không sử dụng.', 'Trò chơi không có quảng cáo banner.'],
        ],
      ),
      p(
        'Trong lúc quảng cáo toàn màn hình hoặc có thưởng đang mở, lối chơi tạm dừng và không tính là thời gian vắng mặt. Giới hạn dùng ngày theo giờ địa phương của thiết bị và bộ đếm cục bộ của Trò chơi; xóa dữ liệu ứng dụng hoặc thay đổi ngày trên thiết bị có thể đặt lại hoặc làm thay đổi các bộ đếm cục bộ này.',
      ),
    ].join(''),
  },
  {
    id: 'ump-consent',
    title: 'Quản lý sự đồng ý và Google UMP',
    html: [
      p(
        'Trước khi khởi tạo SDK Google Mobile Ads, bản phát hành chính thức chạy quy trình <code>update_consent_info</code> của Google User Messaging Platform (UMP). Nếu Google báo khu vực của bạn cần sự đồng ý, Trò chơi tải và hiển thị biểu mẫu đồng ý UMP. SDK Mobile Ads chỉ được khởi tạo khi trạng thái đồng ý thu được là <code>NOT_REQUIRED</code> hoặc <code>OBTAINED</code>. Nếu trạng thái vẫn là <code>REQUIRED</code> — ví dụ biểu mẫu tải lỗi hoặc bị đóng mà không có lựa chọn — SDK không được khởi tạo và không có quảng cáo nào được tải trong phiên đó. Trò chơi vẫn chơi được khi không có quảng cáo.',
      ),
      ul(
        'Khi bạn gửi lựa chọn trong biểu mẫu UMP, kể cả lựa chọn không đồng ý cho một số mục đích, Google áp dụng lựa chọn của bạn khi phục vụ quảng cáo (ví dụ quảng cáo giới hạn hoặc không cá nhân hóa khi áp dụng theo chính sách của Google).',
        'Khi Google báo cần có mục lựa chọn quyền riêng tư, Cài đặt hiển thị <strong>Lựa chọn quyền riêng tư quảng cáo</strong>, mở biểu mẫu lựa chọn quyền riêng tư UMP để bạn xem lại hoặc thay đổi lựa chọn.',
        'Dòng Chính sách quyền riêng tư trong Trò chơi mở thông tin quyền riêng tư của Trò chơi, và bản phát hành chính thức sẽ liên kết đến chính sách lưu trữ này tại địa chỉ do nhà phát hành cấu hình. Mở hoặc đọc chính sách quyền riêng tư không phải là biểu mẫu đồng ý và không thay đổi lựa chọn quảng cáo của bạn; hãy dùng <strong>Lựa chọn quyền riêng tư quảng cáo</strong> hoặc điều khiển của Google/Android cho mục đích đó.',
        flag('Chủ dự án cần xác nhận:') +
          ' tạo và công bố thông báo UMP cho EEA, Vương quốc Anh, Thụy Sĩ và các bang Hoa Kỳ được hỗ trợ trong AdMob, xác minh biểu mẫu lựa chọn quyền riêng tư trên thiết bị thật và cấu hình địa chỉ chính sách lưu trữ trong Trò chơi. Chưa có thông báo UMP nào được xác nhận là đã công bố.',
      ),
    ].join(''),
  },
  {
    id: 'ad-choices',
    title: 'Lựa chọn quyền riêng tư quảng cáo và rút lại sự đồng ý',
    html: [
      p('Bạn có thể kiểm soát quảng cáo và sự đồng ý theo các cách sau:'),
      ul(
        'Trong Trò chơi: mở <strong>Cài đặt → Lựa chọn quyền riêng tư quảng cáo</strong> khi mục này được hiển thị và thay đổi hoặc rút lại lựa chọn trong biểu mẫu lựa chọn quyền riêng tư Google UMP. Việc rút lại không ảnh hưởng đến hoạt động xử lý đã diễn ra trước khi rút.',
        'Trên thiết bị: mở Cài đặt Android → Quyền riêng tư → Quảng cáo (cách gọi tùy phiên bản Android và nhà sản xuất) để xóa hoặc đặt lại mã quảng cáo và từ chối cá nhân hóa quảng cáo.',
        'Trong Tài khoản Google: quản lý cá nhân hóa quảng cáo trong cài đặt quảng cáo của Google (ví dụ My Ad Center hoặc Google Ads Settings) đối với quảng cáo do Google phục vụ.',
        'Mua Pro (giao dịch một lần) để tắt quảng cáo trong Trò chơi, hoặc không dùng quảng cáo có thưởng tùy chọn; Trò chơi vẫn chơi được khi không xem quảng cáo.',
        'Nếu mục <strong>Lựa chọn quyền riêng tư quảng cáo</strong> không hiển thị, Google chưa báo rằng biểu mẫu lựa chọn quyền riêng tư là bắt buộc tại khu vực của bạn; hãy dùng điều khiển Android và Google ở trên hoặc liên hệ chúng tôi để được giúp đỡ.',
      ),
      p(
        'Trên trang web TinkerFern, các tín hiệu từ chối ở cấp trình duyệt như Global Privacy Control và Do Not Track được xử lý theo chính sách quyền riêng tư của trang web TinkerFern. Các tín hiệu này không tự động thay đổi sự đồng ý quảng cáo trong ứng dụng; hãy dùng lựa chọn UMP trong ứng dụng hoặc điều khiển Android/Google cho Trò chơi.',
      ),
    ].join(''),
  },
  {
    id: 'device-identifiers',
    title: 'Mã nhận dạng thiết bị, mã quảng cáo và địa chỉ IP',
    html: [
      p(
        'Bản thân Trò chơi không đọc hay thu thập số sê-ri phần cứng, IMEI, địa chỉ MAC, Android ID, số điện thoại, danh bạ hay danh sách ứng dụng đã cài. Mã nhận dạng duy nhất do Trò chơi tự tạo là mã thiết bị cục bộ ngẫu nhiên trong <code>local.cfg</code> mô tả tại Mục 11.',
      ),
      p(
        'SDK Google Mobile Ads có thể truy cập và thu thập Android advertising ID (AAID), mã bộ ứng dụng và địa chỉ IP của bạn, như mô tả tại Mục 15 và các công bố của Google. Dịch vụ Google Play cũng có thể xử lý mã thiết bị và mã tài khoản để cung cấp Play Games, Play Billing và phân phối ứng dụng. Google xử lý dữ liệu này theo ' +
          googlePrivacy +
          ' của Google. Nhà phát hành không nhận địa chỉ IP hay mã quảng cáo của bạn; báo cáo AdMob hiển thị cho nhà phát hành là dữ liệu tổng hợp. Bạn có thể đặt lại hoặc xóa mã quảng cáo trong Cài đặt Android theo Mục 18.',
      ),
    ].join(''),
  },
  {
    id: 'approximate-location',
    title: 'Vị trí gần đúng suy ra từ địa chỉ IP',
    html: [
      p(
        'Trò chơi không yêu cầu hoặc sử dụng quyền truy cập vị trí của Android và không truy cập GPS hay vị trí chính xác. SDK Google Mobile Ads có thể suy ra vị trí gần đúng của bạn (như cấp thành phố hoặc khu vực) từ địa chỉ IP để phục vụ quảng cáo, đo lường hiệu suất, phòng chống gian lận và tuân thủ yêu cầu khu vực, theo mô tả trong ' +
          admobDisclosure +
          ' của Google. Google Play cũng có thể dùng địa chỉ IP cho tuân thủ khu vực và phân tích. Nhà phát hành không nhận vị trí chính xác hay danh sách vị trí của từng người dùng; báo cáo AdMob và Play Console là dữ liệu tổng hợp. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' xác minh manifest hợp nhất của bản phát hành không chứa quyền vị trí trước khi công bố.',
      ),
    ].join(''),
  },
  {
    id: 'interactions',
    title: 'Tương tác trong ứng dụng và với quảng cáo',
    html: [
      p(
        'Trò chơi ghi các bộ đếm lối chơi cục bộ (tổng số giây chơi, số lượt tăng tốc và quảng cáo theo ngày, thời điểm quảng cáo toàn màn hình gần nhất) trong <code>local.cfg</code> để vận hành tính năng lưu, thưởng và giới hạn tần suất. Các bộ đếm này không được gửi cho nhà phát hành và không có đường truyền sự kiện phân tích nào của nhà phát hành.',
      ),
      p(
        'SDK Google Mobile Ads có thể thu thập thông tin về tương tác của bạn với quảng cáo (như lượt hiển thị, nhấp, xem, hoàn thành và đóng quảng cáo có thưởng) và tương tác ứng dụng liên quan đến quảng cáo (như khởi chạy ứng dụng và yêu cầu quảng cáo), theo mô tả trong ' +
          admobDisclosure +
          ' của Google. Nhà phát hành chỉ thấy báo cáo AdMob tổng hợp như lượt hiển thị, thu nhập ước tính và tỷ lệ lấp đầy.',
      ),
    ].join(''),
  },
  {
    id: 'diagnostics',
    title: 'Chẩn đoán, nhật ký sự cố và dữ liệu hiệu năng',
    html: [
      p(
        'Trò chơi không bao gồm SDK báo lỗi, theo dõi hiệu năng hoặc chẩn đoán phía nhà phát hành (không có Crashlytics, Sentry hay tương đương). Nhà phát hành không nhận nhật ký sự cố, dấu vết lỗi hay dữ liệu hiệu năng thiết bị từ Trò chơi.',
      ),
      p(
        'Google Play có thể thu thập nhật ký sự cố, báo cáo ứng dụng không phản hồi (ANR), dữ liệu hiệu năng và chẩn đoán qua Android vitals và dịch vụ Google Play đối với ứng dụng phân phối trên Google Play, theo điều khoản của Google. Nhà phát hành thấy báo cáo Android vitals tổng hợp trong Play Console. SDK Google Mobile Ads cũng có thể thu thập thông tin chẩn đoán theo ' +
          admobDisclosure +
          ' của Google. Nhật ký gỡ lỗi do bản phát triển ghi vẫn nằm trên thiết bị kiểm thử và không thuộc bản phát hành.',
      ),
    ].join(''),
  },
  {
    id: 'analytics',
    title: 'Phân tích và đo lường',
    html: [
      p(
        'Trò chơi không chứa SDK phân tích, quy kết hay đo lường do nhà phát hành cấu hình (ví dụ Firebase Analytics, AppsFlyer, Adjust, Meta SDK hoặc tương tự) và không gửi sự kiện sử dụng đến nhà phát hành. Nhà phát hành chỉ dùng báo cáo tổng hợp do Google Play Console (lượt cài đặt, gỡ cài đặt, xếp hạng, Android vitals) và AdMob (lượt hiển thị quảng cáo, thu nhập ước tính, tỷ lệ lấp đầy và chỉ số tổng hợp tương tự) cung cấp.',
      ),
      p(
        'Trang web TinkerFern dùng Vercel Web Analytics không cookie cho lượt xem trang tổng hợp và các sự kiện trong danh sách cho phép, theo mô tả tại <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>. Hoạt động đo lường trang web đó không nhận nội dung trò chơi, dữ liệu lưu hay mã nhận dạng trong trò chơi.',
      ),
    ].join(''),
  },
  {
    id: 'support-email',
    title: 'Email hỗ trợ và liên lạc',
    html: [
      p(
        `Nếu bạn gửi email cho chúng tôi tại ${mail} hoặc dùng <a href="/contact">trang liên hệ</a>, chúng tôi nhận địa chỉ email, nội dung tin nhắn, tệp đính kèm bạn chọn gửi và thông tin tiêu đề email thông thường. Chúng tôi chỉ dùng thông tin này để trả lời câu hỏi, khắc phục sự cố được báo, xử lý yêu cầu quyền riêng tư hoặc bảo vệ quyền hợp pháp của mình. Vui lòng không gửi mật khẩu, thông tin thanh toán hay dữ liệu cá nhân nhạy cảm.`,
      ),
      ul(
        'Chúng tôi không dùng email hỗ trợ cho tiếp thị và không thêm bạn vào danh sách gửi thư.',
        'Hộp thư do nhà cung cấp dịch vụ email cung cấp; nhà cung cấp xử lý dữ liệu tin nhắn để chuyển, lọc và lưu email theo điều khoản của họ.',
        flag('Chủ dự án cần xác nhận:') +
          ' xác nhận nhà cung cấp hộp thư, người có quyền truy cập hộp thư và thời hạn lưu trữ. Đề xuất mặc định: chỉ giữ thư từ trong thời gian yêu cầu đang mở và tối đa 24 tháng sau đó, trừ khi cần thời hạn dài hơn cho khiếu nại pháp lý hoặc nghĩa vụ pháp lý.',
        'Bạn có thể yêu cầu chúng tôi xóa thư từ hỗ trợ theo Mục 48. Việc xóa gỡ tin nhắn khỏi hộp thư đang hoạt động, tùy thuộc vào luân chuyển bản sao lưu và nghĩa vụ lưu trữ pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'play-store',
    title: 'Cửa hàng Google Play, xếp hạng và đánh giá',
    html: [
      p(
        'Google Play xử lý việc cài đặt và cập nhật, thông tin tài khoản cửa hàng, thanh toán giao dịch mua, đánh giá và xếp hạng cửa hàng, báo cáo trước phát hành và dữ liệu Android vitals theo ' +
          googlePrivacy +
          ' và điều khoản Google Play. Nếu bạn viết đánh giá công khai trên Google Play, đánh giá và tên hồ sơ Play của bạn có thể hiển thị công khai và với nhà phát hành; nhà phát hành có thể trả lời đánh giá nhưng không kiểm soát hoạt động xử lý dữ liệu cửa hàng của Google.',
      ),
      p(
        'Nhà phát hành có thể thấy thống kê cửa hàng tổng hợp và nội dung đánh giá trong Play Console. Bất cứ nội dung nào bạn đưa vào đánh giá công khai đều là công khai; không đưa thông tin cá nhân hoặc nhạy cảm vào đánh giá.',
      ),
    ].join(''),
  },
  {
    id: 'no-server',
    title: 'Không có hệ thống tài khoản hay máy chủ của nhà phát hành',
    html: [
      p(
        'Civimorph không có hệ thống tài khoản, đăng nhập, hồ sơ, trò chuyện, bảng xếp hạng, cơ sở dữ liệu đám mây hay máy chủ nội bộ do nhà phát hành vận hành. Trò chơi không gửi yêu cầu HTTP đến máy chủ do nhà phát hành kiểm soát và nhà phát hành không nhận dữ liệu lưu, dữ liệu quảng cáo hay dữ liệu lối chơi của bạn. Các dịch vụ Google bạn chọn dùng (Play Games, Play Billing, AdMob/UMP) giao tiếp trực tiếp với máy chủ Google từ thiết bị của bạn.',
      ),
      p(
        flag('Chủ dự án cần xác nhận:') +
          ' xác minh trong bản phát hành cuối cùng, kể cả plugin đã cài và manifest hợp nhất, rằng không có điểm cuối máy chủ nào của nhà phát hành hoặc lệnh gọi mạng bổ sung được thêm vào. Mã nguồn hiện tại không có điểm cuối như vậy.',
      ),
    ].join(''),
  },
  {
    id: 'no-sale',
    title: 'Không bán dữ liệu cá nhân vì tiền',
    html: [
      p(
        'Nhà phát hành không bán dữ liệu cá nhân của bạn để lấy tiền, không cho thuê hay trao đổi dữ liệu cá nhân, không mua dữ liệu về bạn từ các nhà môi giới dữ liệu và không đưa ra lợi ích tài chính để đổi lấy dữ liệu cá nhân. Trò chơi không truyền dữ liệu cá nhân đến nhà phát hành.',
      ),
      p(
        'Tùy theo khu vực, lựa chọn của bạn và cấu hình quảng cáo, việc SDK Google Mobile Ads tiết lộ mã nhận dạng thiết bị, địa chỉ IP và tương tác với quảng cáo hoặc ứng dụng cho Google để cá nhân hóa quảng cáo có thể được coi là "chia sẻ" (hoặc "bán" để đổi lấy lợi ích có giá trị khác) theo luật quyền riêng tư của các bang Hoa Kỳ. Khi đó, bạn có thể từ chối bằng <strong>Cài đặt → Lựa chọn quyền riêng tư quảng cáo</strong> khi được hiển thị, điều khiển quảng cáo Android và Google tại Mục 18, hoặc liên hệ chúng tôi. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của trẻ em dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật.',
      ),
    ].join(''),
  },
  {
    id: 'sensitive-data',
    title: 'Dữ liệu nhạy cảm, thanh toán và quyền truy cập',
    html: [
      p(
        'Chúng tôi không cố ý thu thập hoặc xử lý dữ liệu cá nhân thuộc loại đặc biệt hoặc nhạy cảm như dữ liệu sức khỏe hay sinh trắc học, dữ liệu di truyền, vị trí chính xác, số giấy tờ tùy thân, nguồn gốc chủng tộc hoặc dân tộc, quan điểm chính trị, tín ngưỡng tôn giáo hoặc triết học, tư cách thành viên công đoàn, đời sống tình dục hoặc xu hướng tình dục, hay hồ sơ tội phạm. Không gửi những dữ liệu này cho chúng tôi.',
      ),
      p(
        'Thông tin thẻ thanh toán, ngân hàng và thanh toán do Google Play xử lý; Trò chơi chỉ nhận trạng thái giao dịch và mã token cần thiết để xác nhận và khôi phục Pro, và chỉ lưu cờ đúng/sai cục bộ. Trò chơi yêu cầu các quyền Android được khai báo trong manifest phát hành: hiện tại là <code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code> và <code>VIBRATE</code> trong thiết lập xuất bản; các plugin chính thức dự kiến sẽ thêm quyền thanh toán và mã quảng cáo (như <code>com.android.vending.BILLING</code> và <code>com.google.android.gms.permission.AD_ID</code>), và mọi quyền do plugin thêm sẽ xuất hiện trong manifest hợp nhất. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' kiểm tra manifest hợp nhất của bản phát hành cuối cùng và công bố danh sách quyền cuối cùng trước khi phát hành. Trò chơi không yêu cầu quyền danh bạ, máy ảnh, micrô, bộ nhớ, điện thoại, SMS hay vị trí. Rung chỉ dùng cho phản hồi xúc giác và có thể tắt trong Cài đặt.',
      ),
      p(
        'Sao lưu Android bị tắt cho Trò chơi, vì vậy ứng dụng không đưa tệp lưu cục bộ vào bản sao lưu đám mây của Android.',
      ),
    ].join(''),
  },
  {
    id: 'children',
    title: 'Quyền riêng tư của trẻ em và yêu cầu về độ tuổi',
    html: [
      p(
        'Civimorph được thiết kế là trò chơi chiến lược dành cho đối tượng phổ thông, với giả định hiện tại là đối tượng từ 13 tuổi trở lên và không nhằm đến trẻ em. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' đối tượng mục tiêu cuối cùng, xếp hạng độ tuổi và khai báo nội dung trên Play Console chưa được chủ dự án xác nhận. Bản dựng trước phát hành hiện tại không có màn hình kiểm tra độ tuổi, màn hình tuổi trung lập hay quy trình đồng ý của cha mẹ.',
      ),
      p(
        'Chúng tôi không cố ý yêu cầu trẻ em gửi dữ liệu cá nhân cho chúng tôi và không vận hành tài khoản. Nếu bạn dưới độ tuổi được phép tự đồng ý xử lý dữ liệu tại quốc gia của mình (ví dụ dưới 13 tuổi tại Hoa Kỳ, dưới 13 đến 16 tuổi tại EEA hoặc Vương quốc Anh tùy quốc gia, hoặc độ tuổi khác theo luật địa phương), vui lòng chỉ dùng Trò chơi với cha mẹ hoặc người giám hộ và không gửi email cho chúng tôi khi không có sự tham gia của họ. Nếu bạn tin rằng một trẻ em đã dùng Trò chơi hoặc gửi dữ liệu cá nhân cho chúng tôi, hãy liên hệ; chúng tôi sẽ xóa thư từ hỗ trợ và giúp bạn dùng công cụ của Google đối với dữ liệu do Google nắm giữ.',
      ),
      p(
        'Nếu chủ dự án quyết định bao gồm trẻ em hoặc đối tượng hỗn hợp, Trò chơi phải được thay đổi trước khi phát hành: ví dụ màn hình tuổi trung lập, phiên bản SDK quảng cáo tự chứng nhận của Google Play Families, cách đối xử quảng cáo hướng đến trẻ em không có quảng cáo dựa trên sở thích hay tiếp thị lại, không thu thập mã quảng cáo của trẻ em, sự đồng ý có thể xác minh của cha mẹ khi COPPA hoặc luật địa phương yêu cầu, và thông báo dữ liệu dành cho trẻ em. Bản dựng hiện tại không triển khai các biện pháp này và không được phát hành cho trẻ em hoặc đối tượng hỗn hợp ở dạng hiện tại.',
      ),
    ].join(''),
  },
  {
    id: 'age-screening',
    title: 'Kiểm tra độ tuổi và kiểm soát cho đối tượng hỗn hợp',
    html: [
      p(
        'Mục này ghi nhận khoảng trống thiết kế về quyền riêng tư cần được khắc phục trước khi phát hành. Trò chơi hiện không có cổng độ tuổi, nhập ngày sinh, màn hình tuổi trung lập, xác minh cha mẹ hay cờ quảng cáo hướng đến trẻ em. Cấu hình quảng cáo chính thức không được mặc định mọi người dùng là người lớn trừ khi chủ dự án đã xác nhận đối tượng mục tiêu chỉ dành cho người lớn (13+) trong Play Console và cài đặt quảng cáo Google.',
      ),
      p(
        'Nếu đối tượng mục tiêu cuối cùng bao gồm trẻ em hoặc đối tượng hỗn hợp, phải triển khai màn hình tuổi trung lập theo cách không thúc đẩy người dùng khai sai tuổi; quảng cáo hiển thị cho trẻ em chỉ được đến từ phiên bản SDK tự chứng nhận với cách đối xử hướng đến trẻ em; và Trò chơi phải tránh thu thập mã nhận dạng lâu dài từ trẻ em. Những thay đổi này ảnh hưởng đến luồng lối chơi và nằm ngoài phạm vi đánh giá chính sách này; chúng là điều kiện chặn phát hành cho bất kỳ đối tượng trẻ em hoặc hỗn hợp nào.',
      ),
    ].join(''),
  },
  {
    id: 'families',
    title: 'Chính sách Gia đình của Google Play và yêu cầu quảng cáo',
    html: [
      p(
        'Nếu Trò chơi nhắm đến trẻ em hoặc người dùng chưa rõ độ tuổi, ' +
          familiesPolicy +
          ' sẽ áp dụng. Theo chính sách đó, ứng dụng chỉ được dùng ' +
          familiesSdk +
          ' để phục vụ quảng cáo cho trẻ em hoặc người dùng chưa rõ độ tuổi, không được phục vụ quảng cáo dựa trên sở thích hay tiếp thị lại cho trẻ em, không được thu thập mã quảng cáo từ trẻ em và phải triển khai màn hình tuổi trung lập cho ứng dụng có đối tượng hỗn hợp. Ứng dụng phải khai báo chính xác nhóm tuổi mục tiêu trong Play Console.',
      ),
      p(
        flag('Chủ dự án cần xác nhận:') +
          ' phiên bản plugin AdMob dự kiến và cấu hình yêu cầu quảng cáo hướng đến trẻ em phải được đối chiếu với danh sách SDK tự chứng nhận hiện hành và yêu cầu Gia đình của Google. Chưa có cấu hình tuân thủ Gia đình, chứng nhận hay khai báo Play Console nào được hoàn tất trong bản dựng trước phát hành hiện tại.',
      ),
    ].join(''),
  },
  {
    id: 'transfer-basis',
    title: 'Chuyển dữ liệu quốc tế và biện pháp bảo vệ',
    html: [
      p(
        'Nhà phát hành không vận hành máy chủ và không chuyển tệp lưu cục bộ hay thư từ hỗ trợ sang quốc gia khác để lưu trữ trò chơi. Thư từ hỗ trợ có thể được nhà cung cấp email lưu ở các địa điểm theo điều khoản của họ. Google Play Games, Google Play Billing, dịch vụ Google Play và Google Mobile Ads do Google cung cấp và có thể xử lý dữ liệu tại Hoa Kỳ và các quốc gia khác nơi Google hoặc nhà xử lý phụ của Google hoạt động.',
      ),
      p(
        'Khi pháp luật yêu cầu, Google dựa vào các biện pháp bảo vệ chuyển dữ liệu như quyết định đầy đủ của Ủy ban châu Âu cho EU–US Data Privacy Framework đối với tổ chức được chứng nhận và/hoặc Điều khoản hợp đồng chuẩn (SCC), cùng các cơ chế tương đương của Vương quốc Anh và Thụy Sĩ, theo mô tả trong ' +
          googlePrivacy +
          ' của Google. Đối với người dùng EEA, Vương quốc Anh và Thụy Sĩ, việc chuyển dữ liệu liên quan đến quảng cáo ra ngoài các khu vực này được điều chỉnh bởi lựa chọn đồng ý thu thập qua UMP khi sự đồng ý là cơ sở áp dụng. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' đánh giá xem có phải chỉ định đại diện tại EU hoặc Vương quốc Anh hay không và lập hồ sơ cơ chế chuyển dữ liệu cho việc lưu trữ email hỗ trợ.',
      ),
      p(
        'Đối với người dùng tại Việt Nam, hoạt động xử lý xuyên biên giới của Google có thể liên quan đến việc chuyển dữ liệu cá nhân ra khỏi Việt Nam. Xem Mục 52 về các hồ sơ theo pháp luật Việt Nam.',
      ),
    ].join(''),
  },
  {
    id: 'recipients',
    title: 'Bên nhận dữ liệu và nhà cung cấp dịch vụ bên thứ ba',
    html: [
      table(
        'Dịch vụ bên thứ ba liên quan đến Trò chơi và trang chính sách này',
        ['Nhà cung cấp và dịch vụ', 'Dữ liệu liên quan', 'Vai trò và thông tin quyền riêng tư'],
        [
          [
            'Google Play (phân phối, đánh giá, Android vitals)',
            'Dữ liệu cài đặt và cập nhật, dữ liệu tài khoản cửa hàng, đánh giá, chẩn đoán sự cố và hiệu năng.',
            'Google xử lý theo ' + googlePrivacy + '.',
          ],
          [
            'Google Play Games Services (đăng nhập, bản lưu, thành tựu tùy chọn)',
            'Dữ liệu xác thực tài khoản Google, bản lưu trò chơi (gồm dữ liệu lưu và mã nhận dạng), mở khóa thành tựu.',
            'Google cung cấp dịch vụ và lưu dữ liệu trong tài khoản Google của bạn theo ' + googlePrivacy + '.',
          ],
          [
            'Google Play Billing (giao dịch mua Pro)',
            'Trạng thái giao dịch, mã sản phẩm, mã token giao dịch, xác nhận; hồ sơ đơn hàng.',
            'Google Play xử lý thanh toán và hồ sơ đơn hàng theo điều khoản Google Play và ' +
              googlePrivacy +
              '. Trò chơi chỉ lưu cờ Pro cục bộ.',
          ],
          [
            'Google Mobile Ads / AdMob và Google UMP (quảng cáo và sự đồng ý)',
            'Địa chỉ IP (vị trí gần đúng), mã quảng cáo hoặc mã bộ ứng dụng, tương tác với quảng cáo và ứng dụng, dữ liệu chẩn đoán, lựa chọn đồng ý.',
            'Google và các đối tác quảng cáo xử lý theo mô tả trong ' +
              googlePrivacy +
              ', ' +
              partnerSites +
              ' và ' +
              admobDisclosure +
              '.',
          ],
          [
            'Nhà cung cấp dịch vụ email (hộp thư hỗ trợ)',
            'Địa chỉ email, nội dung tin nhắn, tệp đính kèm, tiêu đề email.',
            'Xử lý và lưu email để vận hành hộp thư. ' +
              flag('Chủ dự án cần xác nhận:') +
              ' xác nhận nhà cung cấp và điều khoản.',
          ],
          [
            'Lưu trữ trang web và hạ tầng cho tinkerfern.work',
            'Dữ liệu kỹ thuật và lượt xem trang tổng hợp cho trang chính sách này.',
            'Được xử lý theo <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.',
          ],
        ],
      ),
      p(
        'Chúng tôi không chia sẻ dữ liệu cá nhân với nhà môi giới dữ liệu, nhà quảng cáo của riêng mình, mạng xã hội, nhà cung cấp phân tích hay nhà cung cấp báo lỗi. Chúng tôi có thể tiết lộ thông tin khi pháp luật yêu cầu, để bảo vệ quyền và an toàn, hoặc liên quan đến khiếu nại pháp lý, theo pháp luật hiện hành.',
      ),
    ].join(''),
  },
  {
    id: 'google-services',
    title: 'Dịch vụ và chính sách của Google',
    html: [
      p(
        'Civimorph dựa vào các dịch vụ Google cho việc phân phối, đăng nhập và lưu đám mây tùy chọn, giao dịch mua, quảng cáo và sự đồng ý. Việc Google xử lý dữ liệu được điều chỉnh bởi chính sách riêng của Google, gồm ' +
          googlePrivacy +
          ', ' +
          partnerSites +
          ', ' +
          admobDisclosure +
          ' và điều khoản Google Play. Chính sách này không sửa đổi điều khoản của Google và Google có thể cập nhật chính sách của mình độc lập.',
      ),
      p(
        'Bản dựng trước phát hành hiện tại liệt kê phiên bản plugin dự kiến trong tài liệu tích hợp (Play Games Services 3.4.0, Google Play Billing 3.3.0 với Billing Library 9.1 và plugin AdMob 7.1). ' +
          flag('Chủ dự án cần xác nhận:') +
          ' xác nhận phiên bản chính xác được cài trong bản phát hành cuối cùng và xem lại công bố hiện hành của Google cho các phiên bản đó.',
      ),
    ].join(''),
  },
  {
    id: 'other-third-parties',
    title: 'Dịch vụ bên thứ ba khác và liên kết',
    html: [
      p(
        'Trò chơi không chứa SDK hay dịch vụ bên thứ ba nào khác ngoài các dịch vụ Google mô tả trong chính sách này: không có đăng nhập mạng xã hội, đối tác trung gian quảng cáo, nhà cung cấp quy kết, nhà cung cấp phân tích hay nhà cung cấp báo lỗi. Hệ điều hành Android, dịch vụ của nhà sản xuất thiết bị và dịch vụ Google Play có thể xử lý dữ liệu theo điều khoản riêng của họ.',
      ),
      p(
        'Trang chính sách này và email hỗ trợ có thể chứa liên kết đến trang web bên thứ ba, như trang chính sách của Google hoặc trang cửa hàng Google Play. Các trang web đó được điều chỉnh bởi chính sách quyền riêng tư riêng; chúng tôi không chịu trách nhiệm về nội dung hay thực tiễn của họ. Nếu phiên bản Trò chơi sau này thêm SDK hoặc dịch vụ mới làm thay đổi hoạt động xử lý mô tả tại đây, chính sách này phải được cập nhật và xin lại sự đồng ý khi pháp luật yêu cầu trước khi thay đổi có hiệu lực.',
      ),
    ].join(''),
  },
  {
    id: 'data-safety',
    title: 'Sự nhất quán với mục An toàn dữ liệu trên Google Play',
    html: [
      p(
        'Khi Trò chơi được gửi lên Google Play, nhà phát hành phải hoàn thành chính xác mục An toàn dữ liệu theo ' +
          dataSafety +
          ' và giữ cho mục này nhất quán với chính sách này cũng như hành vi thực tế của SDK trong bản phát hành. Các câu trả lời dự kiến được ghi trong tài liệu lập bản đồ An toàn dữ liệu nội bộ và phải được đối chiếu với bản phát hành cuối cùng trước khi gửi.',
      ),
      p(
        flag('Chủ dự án cần xác nhận:') +
          ' mục An toàn dữ liệu chưa được gửi và các SDK chính thức chưa được cài vào bản dựng, vì vậy câu trả lời cuối cùng đang chờ xác nhận. Cụ thể, nhà phát hành phải xác minh các loại dữ liệu được SDK AdMob đang dùng thu thập và chia sẻ (ví dụ vị trí gần đúng, tương tác ứng dụng, chẩn đoán, mã nhận dạng thiết bị hoặc quảng cáo), liệu dữ liệu có được mã hóa khi truyền hay không, và các cơ chế xóa dữ liệu hiện có (Xóa toàn bộ tiến trình trong ứng dụng, lựa chọn quyền riêng tư quảng cáo trong ứng dụng khi được hiển thị và liên hệ quyền riêng tư).',
      ),
    ].join(''),
  },
  {
    id: 'security',
    title: 'Bảo mật và lưu trữ dữ liệu',
    html: [
      ul(
        'Tệp cục bộ được lưu trong bộ nhớ riêng của ứng dụng Android, được hệ điều hành bảo vệ bằng hộp cát ứng dụng. Sao lưu Android bị tắt cho Trò chơi.',
        'Tệp lưu được nén gzip với giá trị toàn vẹn SHA-256 để phát hiện hỏng dữ liệu. Tệp không được mã hóa và không có cơ chế chống giả mạo; người có quyền truy cập vào thiết bị đang mở khóa hoặc thiết bị đã root có thể đọc hoặc sửa tệp.',
        'Các SDK Google kết nối với Google qua kết nối mạng được mã hóa khi truyền (TLS/HTTPS) theo thực tiễn bảo mật của Google. Nhà phát hành không có máy chủ để bảo vệ và không thể kiểm tra hạ tầng của Google.',
        'Quyền truy cập vào tài khoản AdMob và Play Console được kiểm soát bởi bảo mật tài khoản Google. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' bật xác thực hai yếu tố, giới hạn quyền truy cập cho nhân sự được ủy quyền và cập nhật thông tin khôi phục.',
        'Không phương thức lưu trữ hay truyền tải nào an toàn tuyệt đối. Nếu bạn cho rằng dữ liệu hoặc thiết bị của mình bị xâm phạm, hãy liên hệ chúng tôi và nhà sản xuất thiết bị hoặc Google khi phù hợp.',
      ),
    ].join(''),
  },
  {
    id: 'breach',
    title: 'Vi phạm dữ liệu và ứng phó sự cố',
    html: [
      p(
        'Nhà phát hành không duy trì máy chủ hay cơ sở dữ liệu người dùng, vì vậy rủi ro chính thuộc kiểm soát của nhà phát hành là hộp thư hỗ trợ, tài khoản Play Console và AdMob, và việc thiết bị cục bộ bị xâm phạm. Nếu nhà phát hành biết được vi phạm dữ liệu cá nhân ảnh hưởng đến dữ liệu mình kiểm soát, nhà phát hành sẽ điều tra, ngăn chặn sự cố, đánh giá rủi ro và thông báo cho người dùng bị ảnh hưởng và/hoặc cơ quan có thẩm quyền theo pháp luật hiện hành (ví dụ thông báo cho cơ quan giám sát trong 72 giờ khi GDPR yêu cầu, và thông báo cho cơ quan có thẩm quyền của Việt Nam trong thời hạn pháp luật Việt Nam yêu cầu).',
      ),
      p(
        'Vì Trò chơi không có tài khoản, nhà phát hành có thể không thể nhận dạng hoặc liên hệ trực tiếp từng người chơi. Khi pháp luật yêu cầu thông báo riêng mà không thể liên hệ, thông tin có thể được công bố trên trang này và trên trang Google Play. Google chịu trách nhiệm thông báo các sự cố bảo mật của mình ảnh hưởng đến dịch vụ Google theo chính sách của Google. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' chỉ định đầu mối ứng phó sự cố và lập quy trình xử lý vi phạm nội bộ trước khi phát hành.',
      ),
    ].join(''),
  },
  {
    id: 'retention',
    title: 'Lịch thời hạn lưu trữ dữ liệu',
    html: [
      p(
        'Chúng tôi chỉ giữ dữ liệu cá nhân trong thời gian cần thiết cho các mục đích mô tả trong chính sách này hoặc theo yêu cầu của pháp luật. Bảng dưới đây nêu hành vi đã được xác minh của mã hiện tại và đánh dấu mọi thời hạn còn cần chủ dự án quyết định.',
      ),
      table(
        'Lịch thời hạn lưu trữ',
        ['Dữ liệu', 'Nơi lưu giữ', 'Thời hạn lưu trữ', 'Tình trạng'],
        [
          [
            'Dữ liệu lưu và <code>.bak</code>',
            'Bộ nhớ riêng của thiết bị',
            'Cho đến khi bạn Xóa toàn bộ tiến trình, xóa dữ liệu ứng dụng hoặc gỡ cài đặt Trò chơi. Nhà phát hành không có bản sao.',
            'Đã xác minh trong mã',
          ],
          [
            'Cài đặt, bộ đếm, mã thiết bị ngẫu nhiên',
            'Thiết bị (<code>local.cfg</code>)',
            'Cho đến khi bạn xóa dữ liệu ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại cài đặt, mã thiết bị và bộ đếm theo ngày.',
            'Đã xác minh trong mã',
          ],
          [
            'Cờ quyền lợi Pro',
            'Thiết bị (<code>entitlement.cfg</code>)',
            'Cho đến khi bạn xóa dữ liệu ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại Pro. Google Play vẫn là nguồn hồ sơ giao dịch mua.',
            'Đã xác minh trong mã',
          ],
          [
            'Bản sao lưu xung đột',
            'Thiết bị (<code>conflict/*.dat</code>)',
            'Được dọn khi một bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, tồn tại đến khi xóa dữ liệu ứng dụng hoặc gỡ cài đặt. Không bị xóa bởi Xóa toàn bộ tiến trình.',
            flag('Chủ dự án cần xác nhận:') +
              ' quyết định có xóa khi Xóa toàn bộ tiến trình và dọn chủ động hay không.',
          ],
          [
            'Bản lưu và thành tựu Play Games',
            'Tài khoản Google / Google Play Games của bạn',
            'Do Google và cài đặt Play Games của bạn kiểm soát. Xóa toàn bộ tiến trình trong ứng dụng yêu cầu xóa bản lưu khi bạn đang đăng nhập; Trò chơi không đặt lại thành tựu.',
            'Do Google kiểm soát; cần xác minh trên thiết bị',
          ],
          [
            'Giao dịch mua và hồ sơ đơn hàng Google Play',
            'Google Play và Play Console',
            'Do Google lưu theo chính sách và nghĩa vụ pháp lý của Google. Mã Trò chơi không xuất dữ liệu đơn hàng trong Play Console.',
            flag('Chủ dự án cần xác nhận:') +
              ' xác nhận liệu dữ liệu đơn hàng có được xuất hoặc lưu hay không và trong bao lâu.',
          ],
          [
            'Dữ liệu quảng cáo và chẩn đoán do Google xử lý',
            'Google',
            'Do Google lưu theo ' + googlePrivacy + ' và điều khoản AdMob. Nhà phát hành chỉ nhận báo cáo tổng hợp.',
            flag('Chủ dự án cần xác nhận:') + ' xác nhận không lưu báo cáo cấp cá nhân hay bản sao nào được xuất.',
          ],
          [
            'Thư từ hỗ trợ',
            'Hộp thư hỗ trợ',
            'Đề xuất: trong thời gian yêu cầu đang mở và tối đa 24 tháng sau đó, trừ khi cần lâu hơn cho khiếu nại pháp lý hoặc nghĩa vụ pháp lý.',
            flag('Chủ dự án cần xác nhận:') + ' xác nhận thời hạn và nhà cung cấp hộp thư.',
          ],
          [
            'Phân tích và nhật ký trang web cho trang này',
            'Hạ tầng trang web TinkerFern',
            'Theo <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.',
            'Theo chính sách trang web',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'delete-in-app',
    title: 'Xóa tiến trình và dữ liệu cục bộ trong ứng dụng',
    html: [
      p(
        'Bạn có thể xóa tiến trình trong Trò chơi: mở menu → <strong>Cài đặt</strong> → <strong>Xóa toàn bộ tiến trình</strong> và xác nhận. Hành động này, theo mã hiện tại:',
      ),
      ul(
        'tạo trò chơi mới và đặt lại thời gian chơi, tiến độ hướng dẫn, nhật ký đã xem và bộ nhớ đệm thành tựu cục bộ;',
        'xóa mã bản lưu đã đồng bộ gần nhất và, nếu bạn đang đăng nhập Google Play Games và có mạng, yêu cầu Play Games xóa bản lưu trò chơi; yêu cầu này bất đồng bộ và có thể thất bại hoặc không khả dụng khi ngoại tuyến hay đã đăng xuất; nếu không hoàn tất, bản lưu đám mây có thể vẫn còn và nên được xóa bằng công cụ của Google (Mục 41);',
        'ghi tệp lưu cục bộ mới;',
        'giữ lại cài đặt, quyền lợi Pro, mã thiết bị cục bộ ngẫu nhiên, bộ đếm quảng cáo và tăng tốc theo ngày và các bản sao lưu xung đột hiện có.',
      ),
      p(
        'Xóa toàn bộ tiến trình không xóa tài khoản Google, hồ sơ hay thành tựu Google Play Games, lịch sử mua hàng Google Play, dữ liệu quảng cáo của Google, dữ liệu chẩn đoán của Google hay email bạn đã gửi hỗ trợ. Để xóa hoàn toàn dữ liệu cục bộ, hãy xóa bộ nhớ ứng dụng trong Cài đặt Android hoặc gỡ cài đặt Trò chơi (Mục 42). Để yêu cầu xóa thư từ hỗ trợ, hãy liên hệ chúng tôi (Mục 48).',
      ),
    ].join(''),
  },
  {
    id: 'delete-play-games',
    title: 'Xóa dữ liệu Google Play Games',
    html: [
      p(
        'Nhà phát hành không thể truy cập hoặc xóa tài khoản Google hay dữ liệu do Google nắm giữ vì Trò chơi không nhận thông tin nhận dạng tài khoản Google của bạn và nhà phát hành không có máy chủ. Để quản lý hoặc xóa dữ liệu Play Games, hãy dùng điều khiển của Google:',
      ),
      ul(
        'Dùng <strong>Xóa toàn bộ tiến trình</strong> trong Trò chơi khi đang đăng nhập để yêu cầu xóa bản lưu trò chơi; kiểm tra trong Play Games xem bản lưu đã mất chưa và thực hiện lại hoặc dùng cài đặt của Google nếu bản lưu vẫn còn.',
        'Quản lý hoặc xóa hồ sơ, thành tựu và bản lưu Play Games trong ứng dụng Google Play Games và điều khiển Tài khoản Google của bạn (ví dụ Tài khoản Google → Dữ liệu &amp; quyền riêng tư và cài đặt Google Play Games có trên thiết bị và trang hỗ trợ của Google).',
        'Đối với lịch sử mua hàng, hoàn tiền và hồ sơ đơn hàng Google Play, hãy dùng hỗ trợ Google Play và lịch sử đơn hàng của bạn; một số hồ sơ có thể phải được giữ vì lý do pháp lý, thuế hoặc kế toán.',
        'Xóa Trò chơi hoặc dữ liệu cục bộ không xóa dữ liệu Play Games, Billing hay quảng cáo do Google nắm giữ.',
      ),
      p(
        'Nếu bạn liên hệ chúng tôi, chúng tôi sẽ chỉ cho bạn công cụ phù hợp của Google; chúng tôi không thể gửi yêu cầu thay bạn đến Google nếu không có thông tin nhận dạng tài khoản Google của bạn.',
      ),
    ].join(''),
  },
  {
    id: 'delete-uninstall',
    title: 'Gỡ cài đặt ứng dụng và xóa dữ liệu cục bộ',
    html: [
      p(
        'Gỡ cài đặt Civimorph khỏi Android sẽ xóa bộ nhớ riêng của ứng dụng, bao gồm <code>save.dat</code>, <code>save.dat.bak</code>, <code>local.cfg</code>, <code>entitlement.cfg</code> và các bản sao lưu trong <code>conflict</code>. Có thể đạt kết quả tương tự mà không cần gỡ cài đặt bằng cách mở Cài đặt Android → Ứng dụng → Civimorph → Bộ nhớ → Xóa bộ nhớ (cách gọi tùy nhà sản xuất). Trò chơi được cấu hình không giữ dữ liệu sau khi gỡ cài đặt và không dùng sao lưu Android.',
      ),
      p(
        'Xóa dữ liệu cục bộ không xóa bản lưu Play Games, thành tựu, hồ sơ mua hàng Google Play, dữ liệu quảng cáo do Google nắm giữ hoặc email hỗ trợ bạn đã gửi. Khi cài đặt lại Trò chơi: Pro có thể được khôi phục qua Google Play khi có mạng; bản lưu đám mây được khôi phục nếu bạn đăng nhập Play Games; nếu không, trò chơi cục bộ mới sẽ bắt đầu.',
      ),
    ].join(''),
  },
  {
    id: 'delete-partners',
    title: 'Yêu cầu gửi Google và đối tác quảng cáo',
    html: [
      p(
        'Đối với dữ liệu do Google nắm giữ, vui lòng dùng điều khiển quyền riêng tư và kênh hỗ trợ của Google: trang Dữ liệu &amp; quyền riêng tư trong Tài khoản Google và My Ad Center hoặc Google Ads Settings để cá nhân hóa quảng cáo; Cài đặt Android → Quyền riêng tư → Quảng cáo để đặt lại hoặc xóa mã quảng cáo và từ chối cá nhân hóa quảng cáo; cài đặt Google Play Games để quản lý dữ liệu Play Games; và hỗ trợ Google Play cho hồ sơ giao dịch mua và đơn hàng. ' +
          googlePrivacy +
          ' của Google giải thích cách bạn thực hiện quyền với Google.',
      ),
      p(
        'Nhà phát hành không nhận dữ liệu quảng cáo hoặc Play Games ở cấp cá nhân mà Google nắm giữ nên không thể truy xuất hoặc xóa dữ liệu đó thay bạn. Nếu bạn liên hệ chúng tôi về dữ liệu do Google nắm giữ, chúng tôi sẽ giải thích điều khiển nào của Google được áp dụng. Nếu bạn cho rằng chính nhà phát hành nắm giữ dữ liệu về bạn (ví dụ thư từ hỗ trợ), hãy dùng quy trình tại Mục 48.',
      ),
    ].join(''),
  },
  {
    id: 'rights-eea',
    title: 'Quyền của bạn tại EEA, Vương quốc Anh và Thụy Sĩ',
    html: [
      p(
        'Nếu bạn ở EEA, Vương quốc Anh hoặc Thụy Sĩ, bạn có các quyền dưới đây theo GDPR, UK GDPR và Đạo luật Bảo vệ dữ liệu 2018 (được sửa đổi bởi Đạo luật Dữ liệu (Sử dụng và Truy cập) 2025, có các quy định bảo vệ dữ liệu có hiệu lực từ ngày 19 tháng 6 năm 2026) và Luật Liên bang về Bảo vệ dữ liệu (FADP) của Thụy Sĩ:',
      ),
      ul(
        'quyền được thông tin về bên kiểm soát, mục đích, cơ sở pháp lý, bên nhận, chuyển dữ liệu, thời hạn lưu trữ và quyền của bạn;',
        'quyền truy cập dữ liệu cá nhân chúng tôi nắm giữ về bạn và nhận bản sao;',
        'quyền đính chính dữ liệu không chính xác hoặc chưa đầy đủ;',
        'quyền xóa dữ liệu, hạn chế xử lý và phản đối việc xử lý dựa trên lợi ích hợp pháp hoặc tiếp thị trực tiếp;',
        'quyền chuyển dữ liệu khi việc xử lý dựa trên sự đồng ý hoặc hợp đồng và được thực hiện tự động;',
        'quyền rút lại sự đồng ý bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý hợp pháp trước đó;',
        'quyền không bị đưa ra quyết định chỉ dựa trên xử lý tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể;',
        'quyền khiếu nại đến cơ quan giám sát (cơ quan bảo vệ dữ liệu địa phương tại EEA, Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO) hoặc Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC)).',
      ),
      p(
        'Chúng tôi phản hồi yêu cầu không chậm trễ quá mức và trong vòng một tháng; thời hạn này có thể được kéo dài thêm hai tháng đối với yêu cầu phức tạp hoặc số lượng lớn, với thông báo trong vòng một tháng. Yêu cầu thường miễn phí, trừ khi rõ ràng vô căn cứ hoặc quá mức. Phần lớn dữ liệu mô tả trong chính sách này do Google nắm giữ: đối với dữ liệu đó, Google là bên cần liên hệ và chúng tôi sẽ hỗ trợ khi pháp luật yêu cầu. Cơ sở pháp lý của chúng tôi được nêu tại Mục 8.',
      ),
    ].join(''),
  },
  {
    id: 'rights-us',
    title: 'Quyền của bạn tại Hoa Kỳ',
    html: [
      p(
        'Nếu bạn cư trú tại California, Đạo luật Quyền riêng tư Người tiêu dùng California được sửa đổi bởi Đạo luật Quyền riêng tư California (CCPA/CPRA) cho bạn quyền biết và truy cập các nhóm và phần cụ thể của thông tin cá nhân chúng tôi đã thu thập, quyền xóa, quyền đính chính, quyền từ chối việc bán hoặc chia sẻ thông tin cá nhân, quyền hạn chế sử dụng và tiết lộ thông tin cá nhân nhạy cảm (chúng tôi không cố ý thu thập thông tin cá nhân nhạy cảm) và quyền không bị phân biệt đối xử khi thực hiện các quyền này. Bạn có thể dùng người đại diện được ủy quyền theo Mục 49. Chúng tôi cố gắng phản hồi trong 45 ngày và có thể gia hạn một lần tối đa 45 ngày kèm thông báo.',
      ),
      p(
        'Các nhóm, nguồn, mục đích và bên nhận thông tin cá nhân được mô tả tại Mục 7, 33 và 39. Nhà phát hành không bán thông tin cá nhân để lấy tiền. Vì SDK Google Mobile Ads có thể tiết lộ mã nhận dạng, địa chỉ IP và tương tác cho Google để cá nhân hóa quảng cáo khi được phép, việc này có thể được coi là "chia sẻ" hoặc "bán" theo luật California và các bang khác. Bạn có thể từ chối qua <strong>Cài đặt → Lựa chọn quyền riêng tư quảng cáo</strong> khi được hiển thị, qua điều khiển quảng cáo Android và Google tại Mục 18, hoặc bằng cách liên hệ chúng tôi. Đối với trang web này, tín hiệu từ chối ở cấp trình duyệt như Global Privacy Control được xử lý theo chính sách quyền riêng tư của trang web TinkerFern.',
      ),
      p(
        'Cư dân các bang khác của Hoa Kỳ có luật quyền riêng tư toàn diện (ví dụ Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana và các bang khác khi có hiệu lực) có thể có quyền truy cập, đính chính, xóa, nhận bản sao, từ chối quảng cáo nhắm mục tiêu, bán hoặc tạo hồ sơ, và khiếu nại quyết định từ chối. Chúng tôi tôn trọng các quyền áp dụng khi chúng tôi thuộc phạm vi các luật đó. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của người tiêu dùng dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật, không dùng thông tin cá nhân cho lợi ích tài chính và không tạo hồ sơ gây hậu quả pháp lý hoặc tương tự đáng kể.',
      ),
    ].join(''),
  },
  {
    id: 'rights-vietnam',
    title: 'Quyền của bạn tại Việt Nam',
    html: [
      p(
        'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ ngày 01 tháng 01 năm 2026 và Nghị định số 356/2025/NĐ-CP hướng dẫn thi hành có hiệu lực từ ngày 01 tháng 01 năm 2026 (thay thế Nghị định số 13/2023/NĐ-CP) quy định các quyền của chủ thể dữ liệu bao gồm: được biết về hoạt động xử lý; đồng ý hoặc không đồng ý và rút lại sự đồng ý; xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu cá nhân; yêu cầu cung cấp, xóa, hạn chế xử lý hoặc phản đối xử lý dữ liệu cá nhân; khiếu nại, tố cáo, khởi kiện, yêu cầu bồi thường thiệt hại; và các quyền khác theo luật. Dữ liệu cá nhân của trẻ em và quyền của người bị mất hoặc hạn chế năng lực hành vi dân sự được người đại diện theo pháp luật thực hiện theo luật; việc xử lý dữ liệu cá nhân của trẻ em nhằm công bố, tiết lộ thông tin về đời sống riêng tư, bí mật cá nhân của trẻ em từ đủ 07 tuổi trở lên phải có sự đồng ý của trẻ em và người đại diện theo pháp luật. Chúng tôi không dự định thực hiện hoạt động xử lý như vậy.',
      ),
      p(
        'Bạn có thể thực hiện quyền bằng cách liên hệ chúng tôi tại ' +
          mail +
          '. Đối với dữ liệu do Google nắm giữ, hãy dùng điều khiển của Google tại Mục 43. Nếu không hài lòng, bạn có thể khiếu nại đến cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam theo pháp luật. Chuyển dữ liệu xuyên biên giới và hồ sơ đánh giá tác động được mô tả tại Mục 52.',
      ),
    ].join(''),
  },
  {
    id: 'rights-other',
    title: 'Quyền của bạn tại các khu vực khác',
    html: [
      ul(
        '<strong>Brazil (LGPD):</strong> bạn có các quyền tại Điều 18 Luật số 13.709/2018, gồm xác nhận, truy cập, đính chính, ẩn danh hóa, chặn hoặc xóa dữ liệu không cần thiết, chuyển dữ liệu, xóa dữ liệu được xử lý dựa trên sự đồng ý, thông tin về chia sẻ và quyền rút lại sự đồng ý. Cơ sở pháp lý gồm sự đồng ý, hợp đồng, lợi ích hợp pháp và nghĩa vụ pháp lý. Theo Điều 14, xử lý dữ liệu cá nhân của trẻ em cần sự đồng ý cụ thể và riêng biệt của cha mẹ hoặc người đại diện theo pháp luật, vì lợi ích tốt nhất của trẻ em; Trò chơi không dự định thu thập dữ liệu của trẻ em. Bạn có thể khiếu nại đến ANPD.',
        '<strong>Canada:</strong> theo PIPEDA, bạn có thể yêu cầu truy cập thông tin cá nhân, yêu cầu đính chính và khiếu nại đến Văn phòng Ủy viên Quyền riêng tư Canada. Tại Quebec, luật quyền riêng tư khu vực tư nhân được hiện đại hóa bởi Luật 25 yêu cầu sự đồng ý của cha mẹ hoặc người giám hộ để thu thập thông tin cá nhân của trẻ dưới 14 tuổi, trừ khi rõ ràng vì lợi ích của trẻ; bạn có thể liên hệ Commission d&rsquo;accès à l&rsquo;information du Québec.',
        '<strong>Úc:</strong> Luật Quyền riêng tư 1988 và Nguyên tắc Quyền riêng tư của Úc cho bạn quyền truy cập, đính chính thông tin cá nhân và khiếu nại đến OAIC. Bộ Quy tắc Quyền riêng tư Trực tuyến cho Trẻ em 2026 được đăng ký ngày 10 tháng 12 năm 2026 và có hiệu lực từ ngày 10 tháng 12 năm 2027 (ít nhất 12 tháng sau ngày đăng ký); bộ quy tắc áp dụng cho dịch vụ trực tuyến có khả năng được trẻ em và người dưới 18 tuổi truy cập. Nhà phát hành phải đánh giá bộ quy tắc trước khi có hiệu lực. ' +
          flag('Chủ dự án cần xác nhận.'),
        '<strong>Nhật Bản:</strong> theo APPI, bạn có thể yêu cầu công bố, chỉnh sửa, tạm dừng sử dụng hoặc ngừng cung cấp cho bên thứ ba và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân (PPC). Hướng dẫn của PPC thường yêu cầu sự đồng ý của người đại diện theo pháp luật đối với trẻ em khoảng 12 đến 15 tuổi trở xuống, tùy dữ liệu và hoàn cảnh.',
        '<strong>Hàn Quốc:</strong> theo PIPA, bạn có quyền truy cập, chỉnh sửa, xóa, tạm dừng xử lý, rút lại sự đồng ý và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân. Cần sự đồng ý của người đại diện theo pháp luật để xử lý dữ liệu cá nhân của trẻ dưới 14 tuổi và các yêu cầu chuyển dữ liệu xuyên biên giới cũng áp dụng.',
        '<strong>Thụy Sĩ:</strong> theo FADP, bạn có quyền truy cập, đính chính, xóa, hạn chế và phản đối, chuyển dữ liệu và rút lại sự đồng ý, và có thể khiếu nại đến FDPIC.',
        'Các quốc gia khác có thể quy định thêm quyền; hãy liên hệ chúng tôi và chúng tôi sẽ xử lý yêu cầu theo pháp luật địa phương áp dụng.',
      ),
    ].join(''),
  },
  {
    id: 'exercise-rights',
    title: 'Cách thực hiện quyền của bạn',
    html: [
      p(`Gửi yêu cầu đến ${mail} với tiêu đề "Civimorph Privacy Request" và cho chúng tôi biết:`),
      ol(
        'quyền bạn muốn thực hiện (ví dụ truy cập, đính chính, xóa, phản đối hoặc rút lại sự đồng ý);',
        'quốc gia hoặc bang bạn cư trú để chúng tôi áp dụng quy trình pháp lý phù hợp;',
        'địa chỉ email bạn đã dùng để liên hệ hỗ trợ và ngày hoặc tiêu đề gần đúng của tin nhắn, nếu yêu cầu liên quan đến thư từ hỗ trợ;',
        'yêu cầu liên quan đến dữ liệu trong ứng dụng/cục bộ, dữ liệu đám mây Play Games, dữ liệu quảng cáo hay chính sách này.',
      ),
      p(
        'Chúng tôi có thể xác minh yêu cầu bằng cách đề nghị bạn trả lời từ địa chỉ email đang giữ thư từ hoặc cung cấp thông tin cần thiết để tìm hồ sơ. Chúng tôi sẽ không yêu cầu giấy tờ tùy thân của chính phủ trừ khi thực sự cần thiết để xác minh yêu cầu, và sẽ không bao giờ yêu cầu mật khẩu Google của bạn. Chúng tôi không thể truy cập dữ liệu Google Play Games, Play Billing hoặc quảng cáo Google vì nhà phát hành không có máy chủ và không nhận các hồ sơ đó; đối với những dữ liệu này, chúng tôi sẽ chỉ cho bạn điều khiển của Google (Mục 41 và 43). Đối với dữ liệu cục bộ, cách nhanh nhất là Xóa toàn bộ tiến trình trong ứng dụng, xóa bộ nhớ ứng dụng hoặc gỡ cài đặt.',
      ),
      p(
        'Bạn cũng có thể dùng các điều khiển tự phục vụ bất cứ lúc nào: Cài đặt → Xóa toàn bộ tiến trình; Cài đặt → Lựa chọn quyền riêng tư quảng cáo (khi được hiển thị); Cài đặt Android → Quyền riêng tư → Quảng cáo; Cài đặt Android → Ứng dụng → Civimorph → Bộ nhớ → Xóa bộ nhớ; hoặc gỡ cài đặt Trò chơi. Chính sách này có bằng tiếng Anh và tiếng Việt; hãy liên hệ chúng tôi nếu bạn cần định dạng tiếp cận thuận tiện hơn.',
      ),
    ].join(''),
  },
  {
    id: 'agents-appeals',
    title: 'Người đại diện được ủy quyền, xác minh và khiếu nại quyết định',
    html: [
      p(
        'Bạn có thể dùng người đại diện được ủy quyền để gửi yêu cầu thay mình. Chúng tôi có thể yêu cầu văn bản ủy quyền có chữ ký của bạn cho phép người đại diện hành động thay bạn, và có thể liên hệ trực tiếp với bạn để xác minh danh tính và ủy quyền. Đối với yêu cầu tại California, người đại diện phải được bạn ủy quyền và, nếu là pháp nhân thương mại, phải đăng ký với Bộ trưởng Ngoại vụ California theo yêu cầu của CCPA; chúng tôi có thể từ chối yêu cầu từ người đại diện không cung cấp được bằng chứng ủy quyền.',
      ),
      p(
        'Nếu bạn ở Hoa Kỳ và chúng tôi từ chối yêu cầu, bạn có thể khiếu nại quyết định bằng cách trả lời phản hồi của chúng tôi trong vòng 30 ngày hoặc thời hạn nêu trong phản hồi. Chúng tôi sẽ xem xét khiếu nại, giải thích kết quả bằng văn bản và, nếu khiếu nại bị từ chối, cho biết cách khiếu nại đến Tổng chưởng lý bang của bạn. Nếu bạn ở EEA, Vương quốc Anh, Thụy Sĩ hoặc khu vực khác có cơ quan giám sát, bạn có thể khiếu nại đến cơ quan nêu tại Mục 54 bất cứ lúc nào. Chúng tôi có thể từ chối các yêu cầu rõ ràng vô căn cứ, quá mức, lặp lại hoặc không thể xác minh, và sẽ nêu lý do.',
      ),
    ].join(''),
  },
  {
    id: 'tracking-signals',
    title: 'Cookie, công nghệ theo dõi và tín hiệu từ chối',
    html: [
      p(
        'Trò chơi là ứng dụng Android, không phải trang web, và không dùng cookie trình duyệt, web beacon hay pixel theo dõi. Trò chơi dùng tệp cục bộ (Mục 9) và dựa vào các SDK Google có thể lưu và truy cập mã nhận dạng trên thiết bị theo chính sách của Google và Mục 15. Điều khiển mã quảng cáo của Android là cách từ chối chính ở cấp thiết bị đối với quảng cáo.',
      ),
      p(
        'Trang chính sách này được lưu trữ trên tinkerfern.work. Lượt truy cập trang web được điều chỉnh bởi <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>: trang không đặt cookie theo dõi hoặc quảng cáo, chỉ lưu tùy chọn cục bộ (chủ đề, mã công cụ yêu thích và gần đây) trong localStorage, và trên tên miền sản xuất dùng Vercel Web Analytics không cookie cho lượt xem trang tổng hợp và sự kiện trong danh sách cho phép. Trang web loại trừ khỏi phân tích những khách truy cập gửi tín hiệu Do Not Track hoặc Global Privacy Control theo chính sách đó. Các tín hiệu trình duyệt này không tự động thay đổi sự đồng ý quảng cáo trong ứng dụng; hãy dùng lựa chọn quyền riêng tư UMP hoặc điều khiển Android/Google cho Trò chơi.',
      ),
    ].join(''),
  },
  {
    id: 'automated-decisions',
    title: 'Quyết định tự động và tạo hồ sơ',
    html: [
      p(
        'Nhà phát hành không dùng dữ liệu cá nhân của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể và không tạo hồ sơ về bạn. Cơ chế trò chơi, quy tắc xử lý xung đột bản lưu và giới hạn tần suất quảng cáo (ngưỡng thời gian chơi, số lượt theo ngày và kiểm tra thời gian kể từ quảng cáo trước) là các quy tắc xác định được áp dụng cục bộ trên thiết bị, không phải quyết định về đặc điểm cá nhân của bạn.',
      ),
      p(
        'Google có thể dùng dữ liệu để phân phối quảng cáo, đo lường và phòng chống gian lận, bao gồm quảng cáo dựa trên sở thích khi sự đồng ý và lựa chọn cho phép. Hoạt động xử lý đó được mô tả trong chính sách của Google; bạn có thể kiểm soát qua biểu mẫu UMP, <strong>Lựa chọn quyền riêng tư quảng cáo</strong>, cài đặt quảng cáo Android và cài đặt quảng cáo Google theo Mục 18.',
      ),
    ].join(''),
  },
  {
    id: 'vietnam-filings',
    title: 'Hồ sơ đánh giá tác động và khai báo tại Việt Nam',
    html: [
      p(
        'Theo Luật số 91/2025/QH15, bên kiểm soát và bên kiểm soát và xử lý phải lập và lưu giữ hồ sơ đánh giá tác động xử lý dữ liệu cá nhân và gửi cơ quan có thẩm quyền trong vòng 60 ngày kể từ ngày đầu tiên xử lý (Điều 21), và hồ sơ đánh giá tác động chuyển dữ liệu cá nhân xuyên biên giới trong vòng 60 ngày kể từ ngày đầu tiên chuyển (Điều 20), trừ trường hợp được miễn. Nghị định số 356/2025/NĐ-CP quy định chi tiết nội dung, biểu mẫu và trình tự. Nhà phát hành cũng phải xác định xem việc chỉ định cán bộ bảo vệ dữ liệu cá nhân hoặc bộ phận chịu trách nhiệm có bắt buộc hay không.',
      ),
      p(
        'Civimorph không có máy chủ của nhà phát hành, nhưng các dịch vụ của Google có thể liên quan đến việc chuyển dữ liệu cá nhân ra khỏi Việt Nam. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' tham vấn luật sư Việt Nam, xác định hồ sơ hoặc trường hợp miễn áp dụng, lập và gửi hồ sơ trong thời hạn pháp luật và ghi nhận tình trạng nộp hồ sơ. Chưa có hồ sơ hay khai báo nào được xác nhận hoàn tất tính đến ngày hiệu lực. Mục này chỉ liên quan đến pháp luật quyền riêng tư và không phải tư vấn pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'changes',
    title: 'Thay đổi Chính sách quyền riêng tư này',
    html: [
      p(
        'Chúng tôi có thể cập nhật Chính sách quyền riêng tư này để phản ánh thay đổi của Trò chơi, tích hợp Google, yêu cầu pháp lý hoặc thực tiễn của nhà phát hành. Chính sách cập nhật sẽ được đăng trên trang này với số phiên bản, ngày hiệu lực và ngày cập nhật mới, và liên kết chính sách trong Trò chơi cùng trang Google Play sẽ được cập nhật trước hoặc khi thay đổi có hiệu lực. Thay đổi quan trọng sẽ được thông báo trước khi có hiệu lực khi pháp luật yêu cầu, và nếu thay đổi dựa trên sự đồng ý, chúng tôi sẽ xin lại sự đồng ý.',
      ),
      p(
        'Trò chơi không có hệ thống tài khoản hay danh sách gửi thư nên chúng tôi không thể gửi email riêng về thay đổi chính sách. Vui lòng xem lại trang này định kỳ. Nếu bạn không đồng ý với chính sách cập nhật, bạn có thể ngừng dùng Trò chơi, xóa tiến trình, xóa dữ liệu cục bộ và gỡ cài đặt Trò chơi, đồng thời dùng điều khiển của Google đối với dữ liệu do Google nắm giữ.',
      ),
    ].join(''),
  },
  {
    id: 'law-complaints',
    title: 'Khiếu nại, cơ quan quản lý và luật điều chỉnh',
    html: [
      p(
        'Vui lòng liên hệ chúng tôi trước để chúng tôi cố gắng giải quyết mối quan ngại của bạn. Bạn cũng có quyền khiếu nại đến cơ quan bảo vệ dữ liệu hoặc quyền riêng tư, bao gồm: cơ quan bảo vệ dữ liệu địa phương tại EEA; Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO); Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC); Cơ quan Bảo vệ Quyền riêng tư California hoặc Tổng chưởng lý California hoặc Tổng chưởng lý bang khác; cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam; Cơ quan Quốc gia về Bảo vệ Dữ liệu của Brazil (ANPD); Văn phòng Ủy viên Quyền riêng tư Canada hoặc Commission d&rsquo;accès à l&rsquo;information du Québec; Văn phòng Ủy viên Thông tin Úc (OAIC); Ủy ban Bảo vệ Thông tin Cá nhân Nhật Bản; và Ủy ban Bảo vệ Thông tin Cá nhân Hàn Quốc.',
      ),
      p(
        'Chính sách này không giới hạn bất kỳ quyền bắt buộc nào của bạn theo luật quốc gia cư trú. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' xác nhận luật điều chỉnh, thẩm quyền tài phán và pháp nhân đã đăng ký của nhà phát hành trước khi công bố. Cho đến lúc đó, nhà phát hành sẽ xử lý yêu cầu theo luật áp dụng cho nhà phát hành và, khi bắt buộc, theo luật nơi bạn cư trú.',
      ),
    ].join(''),
  },
  {
    id: 'document-status',
    title: 'Tình trạng tài liệu, lịch sử phiên bản và ngôn ngữ',
    html: [
      p(
        '<strong>Phiên bản 1.0-draft</strong>, có hiệu lực và cập nhật lần cuối ngày 30 tháng 12 năm 2026. Đây là bản nháp đánh giá ban đầu; chưa có phiên bản nào được công bố trước đó. Chính sách chưa được phê duyệt để công bố.',
      ),
      note(
        'CHƯA SẴN SÀNG CÔNG BỐ.',
        'Cổng công bố đang đóng. Các mục sau phải được giải quyết và xác minh trước khi triển khai trang này hoặc phát hành Trò chơi:',
      ),
      ol(
        'Xác nhận tên pháp nhân, địa chỉ đã đăng ký và thẩm quyền tài phán của nhà phát hành (Mục 2).',
        'Xác nhận bằng văn bản địa chỉ liên hệ quyền riêng tư được theo dõi và quyền sở hữu hộp thư (Mục 3 và 24).',
        'Quyết định và triển khai đối tượng mục tiêu, xếp hạng độ tuổi (13+ hoặc hỗn hợp/trẻ em) và màn hình kiểm tra độ tuổi hay cách đối xử Gia đình khi được yêu cầu (Mục 29 đến 31).',
        'Xác nhận tên gói và mã ứng dụng chính thức; thiết lập hiện tại dùng <code>com.example.nightside</code> (Mục 5).',
        'Cài đặt đúng phiên bản plugin Play Games Services, Google Play Billing và AdMob/UMP chính thức với mã thật, ánh xạ thành tựu và kích hoạt sản phẩm Pro (Mục 12, 13, 15 và 17).',
        'Kiểm tra quyền trong manifest hợp nhất của bản phát hành và ghi lại danh sách quyền cuối cùng (Mục 28).',
        'Tạo và công bố thông báo UMP cho EEA, Vương quốc Anh, Thụy Sĩ và các bang Hoa Kỳ được hỗ trợ, đồng thời xác minh mục lựa chọn quyền riêng tư trên thiết bị (Mục 17).',
        'Ghi nhận quyết định lưu trữ đối với thư từ hỗ trợ, bản sao lưu xung đột và dữ liệu đơn hàng trong Play Console (Mục 14, 24 và 39).',
        'Đánh giá và hoàn tất nghĩa vụ về đại diện EU/UK, DPO và hồ sơ đánh giá tác động tại Việt Nam khi được yêu cầu (Mục 2, 32 và 52).',
        'Hoàn thành mục An toàn dữ liệu và danh mục Google Play nhất quán với chính sách này (Mục 36).',
        'Xác minh hành vi quyền riêng tư của bản phát hành trên thiết bị (đăng nhập, khôi phục sau khi cài lại, xung đột, xóa, mua hàng, quảng cáo có thưởng/xen kẽ, biểu mẫu UMP và lựa chọn quyền riêng tư) và có sự phê duyệt rõ ràng của chủ dự án để triển khai trang này.',
      ),
      p(
        'Ngôn ngữ: chính sách này có bằng tiếng Anh và tiếng Việt. Hai phiên bản được dự định tương đương và sẽ được cập nhật cùng nhau. Nếu có sự không nhất quán và pháp luật hiện hành cho phép, phiên bản tiếng Anh được ưu tiên cho đến khi cả hai phiên bản được hoàn thiện và phê duyệt. Nhà phát hành phải công bố phiên bản tiếng Việt cho người dùng Việt Nam và giữ cả hai phiên bản nhất quán với cấu hình cuối cùng của Trò chơi.',
      ),
      p(
        'Nơi công bố chính sách: địa chỉ lưu trữ sẽ được cấu hình trong Trò chơi (Cài đặt → Chính sách quyền riêng tư mở thông tin quyền riêng tư trong trò chơi và, khi đã cấu hình, mở chính sách lưu trữ) và nhập vào trang cửa hàng Google Play. ' +
          flag('Chủ dự án cần xác nhận:') +
          ' đặt <code>PRIVACY_URL</code> thành địa chỉ chính sách lưu trữ cuối cùng trước khi phát hành. Cấu hình trước phát hành hiện tại để trống.',
      ),
    ].join(''),
  },
];
