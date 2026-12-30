import { SITE } from '../config/site';
import { p, table, ul, type PolicySection } from './civimorph-privacy-shared';

const email = SITE.contactEmail;
const mail = `<a href="mailto:${email}">${email}</a>`;
const contactPage = '<a href="/contact">trang liên hệ</a>';
const googlePrivacy = '<a href="https://policies.google.com/privacy">Chính sách quyền riêng tư của Google</a>';
const admobDisclosure =
  '<a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Công bố dữ liệu Google AdMob trên Google Play</a>';
const dataSafety =
  '<a href="https://support.google.com/googleplay/android-developer/answer/10787469">hướng dẫn An toàn dữ liệu của Google Play</a>';

export const VI_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Giới thiệu và phạm vi',
    html: [
      p(
        'Chính sách quyền riêng tư này giải thích cách dữ liệu cá nhân được xử lý khi bạn sử dụng <strong>Civimorph: Merge &amp; Evolve</strong> ("Civimorph", "Trò chơi", "chúng tôi"), một trò chơi Android do XingZhuang phát hành dưới thương hiệu TinkerFern. Chính sách cũng giải thích cách chúng tôi xử lý thông tin bạn gửi khi liên hệ hỗ trợ.',
      ),
      p(
        'Phiên bản Chính sách 1.0 có hiệu lực từ ngày 30 tháng 12 năm 2026 và áp dụng cho Civimorph phiên bản 2.0.0 cho Android, bao gồm các tích hợp Google Play chính thức được mô tả trong Chính sách này: đăng nhập, lưu trò chơi và thành tựu tùy chọn qua Google Play Games Services; Google Play Billing cho giao dịch mua Pro một lần; và Google Mobile Ads (AdMob) cùng sự đồng ý qua Google User Messaging Platform (UMP) cho phiên bản miễn phí. Nhà phát hành không vận hành máy chủ, hệ thống tài khoản trò chơi hay SDK phân tích/báo lỗi.',
      ),
      p(
        'Chính sách này không điều chỉnh toàn bộ lượt truy cập trang web TinkerFern, các ứng dụng khác của TinkerFern hoặc trang web và dịch vụ của bên thứ ba. Lượt truy cập trang web được điều chỉnh bởi <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>. Google Play và các dịch vụ Google khác bạn sử dụng được điều chỉnh bởi điều khoản và chính sách quyền riêng tư riêng của Google.',
      ),
    ].join(''),
  },
  {
    id: 'publisher',
    title: 'Nhà phát hành, bên kiểm soát và liên hệ',
    html: [
      p(
        'Civimorph do <strong>XingZhuang</strong> phát hành, đơn vị vận hành thương hiệu và trang web TinkerFern (<a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>). Đối với hoạt động xử lý do chúng tôi chỉ đạo được mô tả trong Chính sách này (chủ yếu là Trò chơi, dữ liệu cục bộ và liên lạc hỗ trợ), nhà phát hành là bên kiểm soát. Google xử lý dữ liệu cho các dịch vụ của mình theo chính sách của Google; khi Google là bên xử lý hoặc bên kiểm soát độc lập, vai trò của Google được điều chỉnh bởi điều khoản của Google.',
      ),
      table(
        'Thông tin nhà phát hành và liên hệ',
        ['Hạng mục', 'Chi tiết'],
        [
          ['Ứng dụng', 'Civimorph: Merge &amp; Evolve cho Android, phiên bản 2.0.0'],
          ['Nhà phát hành / bên kiểm soát', 'XingZhuang (thương hiệu TinkerFern)'],
          ['Trang web', '<a href="https://www.tinkerfern.work/">www.tinkerfern.work</a>'],
          [
            'Liên hệ quyền riêng tư và hỗ trợ',
            `${mail} hoặc <a href="https://www.tinkerfern.work/contact">trang liên hệ TinkerFern</a>`,
          ],
          ['Phiên bản chính sách và ngày hiệu lực', 'Phiên bản 1.0 — 30 tháng 12 năm 2026'],
        ],
      ),
      p(
        'Trò chơi không vận hành hệ thống tài khoản riêng nên chúng tôi không thể nhận dạng bạn từ tên người chơi hoặc hồ sơ trong trò chơi. Nếu bạn liên hệ qua email, chúng tôi sử dụng địa chỉ email bạn gửi.',
      ),
    ].join(''),
  },
  {
    id: 'summary',
    title: 'Tóm tắt các thực tiễn chính',
    html: [
      ul(
        '<strong>Dữ liệu trò chơi cục bộ.</strong> Tiến trình, cài đặt, thành tựu cục bộ, bộ đếm theo ngày, mã nhận dạng cục bộ ngẫu nhiên, trạng thái mở khóa cục bộ và bản sao lưu được lưu trong bộ nhớ riêng của ứng dụng trên thiết bị.',
        '<strong>Google Play Games tùy chọn.</strong> Nếu bạn đăng nhập, bản lưu và thành tựu được lưu trong tài khoản Google Play Games của bạn. Bạn có thể chơi mà không đăng nhập; Trò chơi không yêu cầu tên người chơi, ảnh đại diện, email hoặc danh sách bạn bè.',
        '<strong>Google Play Billing.</strong> Google Play xử lý giao dịch mua Pro một lần. Trò chơi chỉ lưu cờ Pro cục bộ và không bao giờ nhận thông tin thẻ hay tài khoản ngân hàng của bạn.',
        '<strong>Quảng cáo.</strong> Người chơi miễn phí có thể thấy quảng cáo có thưởng và xen kẽ của Google AdMob; SDK Google Mobile Ads có thể thu thập và chia sẻ mã nhận dạng thiết bị/quảng cáo, địa chỉ IP (vị trí gần đúng), tương tác với ứng dụng/quảng cáo và dữ liệu chẩn đoán theo mô tả của Google. Google UMP quản lý sự đồng ý và lựa chọn quyền riêng tư. Pro tắt quảng cáo.',
        '<strong>Không có máy chủ hay tài khoản của nhà phát hành.</strong> Trò chơi không có đăng ký, đăng nhập, máy chủ nội bộ, cơ sở dữ liệu, trò chuyện, bảng xếp hạng hay hồ sơ người dùng do nhà phát hành vận hành. Nhà phát hành không nhận dữ liệu lưu hay dữ liệu quảng cáo của bạn.',
        '<strong>Không có SDK phân tích hay báo lỗi của nhà phát hành.</strong> Trò chơi không chứa Firebase Analytics, Crashlytics, Sentry, SDK quy kết hay SDK đo lường nào khác của nhà phát hành.',
        '<strong>Nền tảng Google Play.</strong> Google Play xử lý việc phân phối ứng dụng, dữ liệu tài khoản cửa hàng, đánh giá và chẩn đoán nền tảng theo chính sách riêng của Google.',
        '<strong>Lựa chọn của bạn.</strong> Dùng Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư để thay đổi lựa chọn đồng ý quảng cáo khi Google UMP cung cấp biểu mẫu, mở toàn bộ chính sách trực tuyến từ Cài đặt, xóa tiến trình hoặc dữ liệu cục bộ, và liên hệ chúng tôi cho yêu cầu quyền riêng tư.',
        '<strong>Trẻ em.</strong> Trò chơi là trò chơi chiến lược dành cho đối tượng phổ thông, không hướng đến trẻ em dưới 13 tuổi. Trò chơi không có màn hình xác minh độ tuổi và không tuyên bố tuân thủ chương trình Gia đình của Google Play.',
      ),
    ].join(''),
  },
  {
    id: 'application',
    title: 'Ứng dụng được áp dụng và cấu hình hiện tại',
    html: [
      table(
        'Ứng dụng và cấu hình hiện tại',
        ['Hạng mục', 'Chi tiết'],
        [
          ['Tên trò chơi', 'Civimorph: Merge &amp; Evolve'],
          ['Phiên bản áp dụng', 'Phiên bản Android 2.0.0'],
          ['Kênh phân phối', 'Google Play (Android)'],
          ['Phiên bản chính sách', '1.0, hiệu lực ngày 30 tháng 12 năm 2026'],
          [
            'Dịch vụ Google',
            'Google Play Games Services tùy chọn (đăng nhập, lưu trò chơi, thành tựu); Google Play Billing (mua Pro một lần); Google AdMob cùng Google UMP (quảng cáo có thưởng và xen kẽ cho bản miễn phí). Không có quảng cáo banner.',
          ],
          [
            'Máy chủ / tài khoản nhà phát hành',
            'Không có. Nhà phát hành không có máy chủ, hệ thống tài khoản, cơ sở dữ liệu hay SDK phân tích/báo lỗi.',
          ],
          [
            'Kiểm soát quyền riêng tư trong ứng dụng',
            'Cài đặt → Quyền riêng tư gồm Lựa chọn quyền riêng tư (UMP), Chính sách quyền riêng tư (tóm tắt và nút mở Chính sách trực tuyến) và Liên hệ hỗ trợ (địa chỉ email và nút gửi email). Cài đặt → Xóa toàn bộ tiến trình bắt đầu lại và yêu cầu Google Play xóa bản lưu đám mây khi đã đăng nhập.',
          ],
        ],
      ),
      p(
        'Khai báo An toàn dữ liệu trên Google Play sẽ được giữ nhất quán với Chính sách này và bản phát hành: bản thân Trò chơi không thu thập hoặc nhận dữ liệu cho nhà phát hành; Google Play, Google Play Games, Google Play Billing và Google Mobile Ads xử lý dữ liệu như mô tả trong Chính sách này. Nếu phiên bản sau thêm SDK, tính năng tài khoản hoặc thực tiễn dữ liệu mới, chúng tôi sẽ cập nhật Chính sách này và khai báo An toàn dữ liệu trước khi thay đổi có hiệu lực.',
      ),
    ].join(''),
  },
  {
    id: 'local-data',
    title: 'Dữ liệu được lưu cục bộ trên thiết bị của bạn',
    html: [
      p(
        'Trò chơi lưu các nhóm dữ liệu sau trong bộ nhớ riêng của ứng dụng (<code>user://</code> trong Godot, ánh xạ tới bộ nhớ riêng của ứng dụng trên Android). Ứng dụng khác không thể đọc bộ nhớ này và chúng tôi không thể truy cập từ xa.',
      ),
      table(
        'Các nhóm dữ liệu cục bộ',
        ['Nhóm', 'Nội dung', 'Mục đích'],
        [
          [
            'Tiến trình chơi',
            'Thời đại văn minh, tài nguyên, công trình, thành phố, kỳ quan, định luật, di vật, phát minh, số vũ trụ, thống kê và thời gian chơi.',
            'Lưu và khôi phục trò chơi trên thiết bị và, nếu bạn đăng nhập, trong bản lưu Google Play Games.',
          ],
          [
            'Siêu dữ liệu bản lưu và mã nhận dạng cục bộ',
            'Mã bản lưu ngẫu nhiên, mã thiết bị cục bộ ngẫu nhiên, thời điểm lưu, tổng số giây chơi, thời đại, số lượt, số vũ trụ và giá trị tiến trình.',
            'Quản lý bản lưu, quyết định đồng bộ/xung đột đám mây và bản sao lưu.',
          ],
          [
            'Cài đặt và trạng thái cục bộ',
            'Nhạc, hiệu ứng âm thanh, rung, giảm chuyển động, bảng tương phản cao, tiết kiệm pin, ngôn ngữ, bước hướng dẫn, nhật ký đã xem, bộ nhớ đệm thành tựu cục bộ, bộ đếm tăng tốc và quảng cáo theo ngày, thời điểm quảng cáo toàn màn hình gần nhất và thời điểm đồng bộ gần nhất.',
            'Ghi nhớ tùy chọn, tiếp tục hướng dẫn, hiển thị thành tựu, áp dụng giới hạn quảng cáo/tăng tốc và lên lịch đồng bộ đám mây.',
          ],
          [
            'Bộ nhớ đệm quyền lợi Pro cục bộ',
            'Giá trị đúng/sai ghi nhận rằng Google Play báo giao dịch Pro thuộc sở hữu của bạn gần nhất.',
            'Giữ Pro khả dụng khi ngoại tuyến qua các lần mở ứng dụng. Trạng thái giao dịch Google Play vẫn là nguồn xác định khi trực tuyến.',
          ],
          [
            'Tệp sao lưu và xung đột cục bộ',
            'Bản lưu trước (<code>save.dat.bak</code>) và bản sao lưu xung đột/khôi phục trong <code>conflict/</code>.',
            'Khôi phục khi lưu bị gián đoạn và giữ bản bị loại bỏ khi giải quyết xung đột bản lưu cục bộ/đám mây hoặc khi không đọc được bản lưu đám mây.',
          ],
        ],
      ),
      p(
        'Các tệp được dùng gồm <code>save.dat</code>, <code>save.dat.bak</code>, <code>local.cfg</code>, <code>entitlement.cfg</code> và các tệp trong <code>conflict/</code> (bản giả lập phát triển trên máy tính có thể dùng tệp đám mây giả cục bộ, không dùng trong bản phát hành Android chính thức). Sao lưu Android bị tắt cho Trò chơi (<code>allowBackup=false</code>), nên ứng dụng không đưa các tệp này vào bản sao lưu đám mây của Android. Xóa bộ nhớ ứng dụng hoặc gỡ cài đặt sẽ xóa chúng theo mục xóa dữ liệu.',
      ),
    ].join(''),
  },
  {
    id: 'save-data',
    title: 'Dữ liệu lưu, mã nhận dạng cục bộ và bản sao lưu',
    html: [
      p(
        'Tệp lưu dùng định dạng <code>NSV2</code>: 4 byte nhận dạng, 32 byte giá trị toàn vẹn SHA-256 và JSON nén gzip. Kích thước tối đa sau giải nén được chấp nhận là 1 MiB. Giá trị SHA-256 phát hiện hỏng dữ liệu ngoài ý muốn; đây không phải mã hóa và không phải tính năng chống giả mạo hay bảo mật.',
      ),
      ul(
        'Tệp lưu chứa trạng thái trò chơi và siêu dữ liệu nêu ở mục trước. Tệp không chứa tên, địa chỉ email, số điện thoại, danh bạ, ảnh, vị trí chính xác, mã quảng cáo hay mã phần cứng.',
        'Mã thiết bị cục bộ ngẫu nhiên được tạo từ 8 byte ngẫu nhiên (16 ký tự thập lục phân) ở lần chạy đầu và lưu trong <code>local.cfg</code>. Mã không bắt nguồn từ tài khoản Google, Android ID, IMEI, địa chỉ MAC hay mã quảng cáo. Mã dùng để phân biệt thiết bị khi xử lý bản lưu/xung đột và được đưa vào siêu dữ liệu bản lưu có thể được tải lên bản lưu Google Play Games nếu bạn đăng nhập.',
        'Bản lưu trước được giữ làm <code>save.dat.bak</code> khi bản lưu mới thay thế. Khi giải quyết xung đột cục bộ/đám mây hoặc không đọc được bản lưu đám mây, Trò chơi có thể ghi bản sao lưu vào <code>conflict/</code>. Bản sao lưu xung đột chỉ được dọn khi bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, chúng tồn tại đến khi xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình không xóa các bản sao lưu xung đột hiện có.',
      ),
    ].join(''),
  },
  {
    id: 'purposes-legal-bases',
    title: 'Mục đích và cơ sở pháp lý cho việc xử lý',
    html: [
      p(
        'Chúng tôi sử dụng dữ liệu cho các mục đích dưới đây. Khi GDPR, UK GDPR hoặc FADP của Thụy Sĩ áp dụng, chúng tôi dựa vào cơ sở pháp lý được nêu cho hoạt động xử lý do chúng tôi chỉ đạo. Google mô tả cơ sở pháp lý cho hoạt động xử lý của mình trong chính sách và điều khoản của Google.',
      ),
      table(
        'Mục đích và cơ sở pháp lý',
        ['Hoạt động xử lý', 'Mục đích', 'Cơ sở pháp lý'],
        [
          [
            'Dữ liệu trò chơi cục bộ trên thiết bị',
            'Cung cấp Trò chơi, ghi nhớ cài đặt và giữ tiến trình trên thiết bị.',
            'Thực hiện hợp đồng hoặc các bước theo yêu cầu của bạn trước khi dùng Trò chơi (Điều 6(1)(b) GDPR); lợi ích hợp pháp trong vận hành ổn định khi áp dụng.',
          ],
          [
            'Đăng nhập, lưu trò chơi và thành tựu Google Play Games tùy chọn',
            'Sao lưu và đồng bộ tiến trình, mở khóa thành tựu trong tài khoản Google Play Games khi bạn chọn dùng.',
            'Các bước theo yêu cầu / thực hiện hợp đồng (Điều 6(1)(b) GDPR) hoặc sự đồng ý khi cần. Google xử lý xác thực tài khoản theo điều khoản của Google.',
          ],
          [
            'Mua Pro qua Google Play Billing và bộ nhớ đệm quyền lợi cục bộ',
            'Xử lý và khôi phục giao dịch mua Pro một lần, giữ Pro khả dụng khi ngoại tuyến.',
            'Thực hiện hợp đồng (Điều 6(1)(b) GDPR); nghĩa vụ pháp lý khi áp dụng. Google Play xử lý thanh toán và hồ sơ đơn hàng theo điều khoản của Google.',
          ],
          [
            'Quảng cáo, sự đồng ý và mã nhận dạng liên quan quảng cáo',
            'Hiển thị quảng cáo có thưởng và xen kẽ cho người chơi miễn phí, đo lường quảng cáo, phòng chống gian lận và tôn trọng lựa chọn đồng ý.',
            'Sự đồng ý (Điều 6(1)(a) GDPR và ePrivacy/PECR Vương quốc Anh khi cần) thu thập qua Google UMP; lợi ích hợp pháp trong việc duy trì trò chơi miễn phí và phòng chống gian lận/lạm dụng khi không cần sự đồng ý; Google dựa vào cơ sở riêng của mình cho hoạt động xử lý của Google.',
          ],
          [
            'Thư từ hỗ trợ',
            'Trả lời câu hỏi, báo lỗi, yêu cầu quyền riêng tư và theo dõi liên quan; bảo vệ quyền hợp pháp.',
            'Lợi ích hợp pháp trong việc hỗ trợ người dùng và vận hành hoạt động (Điều 6(1)(f) GDPR), các bước theo yêu cầu (Điều 6(1)(b) GDPR) hoặc sự đồng ý khi bạn cung cấp thông tin tùy chọn; nghĩa vụ pháp lý khi áp dụng.',
          ],
          [
            'Nghĩa vụ pháp lý và tuân thủ',
            'Tuân thủ yêu cầu về thuế, kế toán, tiêu dùng, quyền riêng tư và pháp luật khác; xác lập hoặc bảo vệ khiếu nại pháp lý.',
            'Nghĩa vụ pháp lý (Điều 6(1)(c) GDPR) hoặc lợi ích hợp pháp (Điều 6(1)(f) GDPR).',
          ],
        ],
      ),
      ul(
        'Chúng tôi không dự định xử lý dữ liệu thuộc loại đặc biệt và đề nghị bạn không gửi các dữ liệu đó cho chúng tôi.',
        'Chúng tôi không dùng dữ liệu của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể và nhà phát hành không tạo hồ sơ về bạn.',
        'Khi việc xử lý dựa trên sự đồng ý, bạn có thể rút lại bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý đã diễn ra trước đó. Đối với sự đồng ý quảng cáo, hãy dùng Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi được cung cấp hoặc điều khiển Android/Google tại Chính sách này. Khi việc xử lý dựa trên lợi ích hợp pháp, bạn có thể phản đối bằng cách liên hệ chúng tôi; chúng tôi sẽ dừng lại trừ khi có lý do hợp pháp thuyết phục hoặc nghĩa vụ pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'play-games',
    title: 'Dịch vụ Google Play Games',
    html: [
      p(
        'Đăng nhập Google Play Games Services là tùy chọn. Bạn có thể chơi mà không đăng nhập; khi đó không có bản lưu hay thành tựu nào được gửi đến Google. Khi bạn đăng nhập (ví dụ từ Cài đặt → Lưu trên Google Play), bản phát hành chính thức dùng Google Play Games Services cho bản lưu trò chơi và thành tựu.',
      ),
      ul(
        '<strong>Xác thực tài khoản:</strong> Google xử lý đăng nhập và xác thực Play Games theo ' +
          googlePrivacy +
          '. Trò chơi đọc trạng thái đã đăng nhập hay chưa và không yêu cầu hoặc lưu tên người chơi, mã người chơi, ảnh đại diện, địa chỉ email hay danh sách bạn bè. Trò chơi không gọi API bảng xếp hạng, sự kiện hay hồ sơ người chơi.',
        '<strong>Bản lưu trò chơi:</strong> bản lưu có tên <code>nightside_main</code>. Phần mô tả hiển thị giá trị tiến trình theo định dạng <code>K x.xx</code>; giá trị thời gian chơi/tiến trình dựa trên tổng số giây chơi. Nội dung bản lưu chính là tệp <code>NSV2</code> mô tả tại mục dữ liệu lưu, bao gồm mã bản lưu và mã thiết bị ngẫu nhiên.',
        '<strong>Thành tựu:</strong> Trò chơi định nghĩa 20 thành tựu logic (ví dụ <code>ach_fire</code>, <code>ach_smart</code>, <code>ach_type6</code> và <code>ach_legacy</code>) được ánh xạ tới mã thành tựu Google Play Games. Thành tựu được gửi đến Play Games khi bạn đăng nhập và được thử lại sau khi đăng nhập; bộ nhớ đệm cục bộ trong <code>local.cfg</code> điều khiển màn hình thành tựu trong trò chơi. Play Games có thể hiển thị thành tựu và thông tin hồ sơ với người khác tùy theo cài đặt Play Games của bạn.',
        '<strong>Đồng bộ và xung đột:</strong> khi đã đăng nhập, Trò chơi đồng bộ với bản lưu trò chơi sau khi đăng nhập, khi ứng dụng tạm dừng/tiếp tục và định kỳ trong lúc chơi (khoảng mỗi 5 phút). Nếu bản lưu cục bộ và bản lưu đám mây chứa tiến trình độc lập, Trò chơi hiển thị màn hình xung đột và hỏi bạn giữ bản lưu cục bộ hay bản lưu đám mây; bản bị loại bỏ được lưu cục bộ làm bản sao lưu. Nếu không thể giải mã bản lưu đám mây, Trò chơi không ghi đè lên bản đó, lưu bản sao lưu cục bộ và thử lại sau. Bản thân Google Play Games có thể tự giải quyết một số xung đột bản lưu theo quy tắc thời gian chơi/tiến trình của plugin.',
        '<strong>Đăng xuất:</strong> bạn có thể chơi không cần Play Games hoặc ngắt kết nối qua ứng dụng/cài đặt Google Play Games, tài khoản Google, hoặc bằng cách xóa dữ liệu Trò chơi hay gỡ cài đặt. Khi đăng xuất, tính năng đám mây ngừng hoạt động và chơi cục bộ vẫn tiếp tục.',
      ),
    ].join(''),
  },
  {
    id: 'billing',
    title: 'Google Play Billing và giao dịch mua Pro',
    html: [
      p(
        'Giao dịch mua Pro một lần được Google Play Billing xử lý với mã sản phẩm <code>nightside_pro</code> (mã sản phẩm nội bộ; sản phẩm hiển thị là Pro). Sản phẩm không tiêu hao và không bao giờ bị tiêu hao. Trò chơi truy vấn thông tin sản phẩm và giao dịch hiện có, bắt đầu quy trình mua của Google Play khi bạn chọn mua, xác nhận giao dịch và kiểm tra lại giao dịch khi kết nối và khi ứng dụng trở lại nền trước để có thể khôi phục Pro. Giá hiển thị trên Android do Google Play cung cấp.',
      ),
      ul(
        'Trò chơi không bao giờ nhận hoặc lưu thẻ thanh toán, tài khoản ngân hàng hay địa chỉ thanh toán của bạn. Google Play xử lý thanh toán.',
        'Mã token giao dịch do Google Play trả về được chuyển cho Google để xác nhận và không được Trò chơi lưu lại. Trò chơi chỉ lưu cờ Pro đúng/sai trong <code>entitlement.cfg</code>.',
        'Nếu truy vấn giao dịch thành công cho thấy sản phẩm không còn thuộc sở hữu của bạn (ví dụ sau khi hoàn tiền hoặc thu hồi), Trò chơi xóa cờ Pro cục bộ. Nếu truy vấn lỗi vì sự cố kết nối, cờ cục bộ được giữ nguyên. Yêu cầu hoàn tiền do Google Play và nhà phát hành xử lý theo chính sách của Google Play.',
        'Google Play lưu hồ sơ đơn hàng và giao dịch theo chính sách và nghĩa vụ pháp lý của Google. Nhà phát hành có thể thấy thông tin đơn hàng trong Play Console (như mã đơn hàng, thời điểm mua, sản phẩm, email hoặc khu vực của người mua và trạng thái hoàn tiền) để hỗ trợ, hoàn tiền và kế toán.',
        'Xóa toàn bộ tiến trình không xóa Pro; Trò chơi giữ cờ Pro và Google Play vẫn là nơi xác định giao dịch mua.',
      ),
    ].join(''),
  },
  {
    id: 'admob',
    title: 'Quảng cáo và Google AdMob',
    html: [
      p(
        'Phiên bản miễn phí của Trò chơi hiển thị quảng cáo qua SDK Google Mobile Ads (AdMob) cùng quản lý sự đồng ý Google UMP. Quảng cáo bị tắt cho người dùng Pro và không hiển thị khi Pro đang hoạt động. Với người chơi không dùng Pro, Trò chơi bắt đầu luồng quảng cáo/sự đồng ý khi khởi chạy ứng dụng; nếu bạn mua Pro trong cùng phiên mà quảng cáo đã bắt đầu, Trò chơi ngừng tải và hiển thị quảng cáo ngay lập tức, nhưng SDK Google Mobile Ads có thể đã được khởi tạo trước đó trong phiên. Nếu bạn đã có Pro từ lúc khởi chạy, Trò chơi không khởi động SDK quảng cáo.',
      ),
      p(
        'SDK quảng cáo của Google có thể thu thập và chia sẻ các nhóm dữ liệu được mô tả trong ' +
          admobDisclosure +
          ' và ' +
          googlePrivacy +
          ' của Google, bao gồm địa chỉ IP (có thể suy ra vị trí gần đúng), tương tác trong ứng dụng và với quảng cáo, thông tin chẩn đoán, mã nhận dạng thiết bị hoặc quảng cáo như Android advertising ID (AAID) và mã bộ ứng dụng. Google dùng dữ liệu này cho quảng cáo, phân tích, phòng chống gian lận và lạm dụng, theo mô tả thêm trong chính sách của Google. Nhà phát hành không nhận trực tiếp dữ liệu này và chỉ thấy báo cáo tổng hợp trong AdMob.',
      ),
      ul(
        'Cấu hình chính thức đặt xếp hạng nội dung quảng cáo tối đa là PG. Không dùng quảng cáo banner.',
        'Quảng cáo có thưởng tùy chọn: <code>away_double</code> được cung cấp một lần cho mỗi hộp thoại chào mừng trở lại để nhân đôi phần thưởng khi vắng mặt; <code>boost</code> được cung cấp trong hộp thoại tăng tốc và giới hạn 6 lượt mỗi ngày theo lịch cục bộ. Phần thưởng chỉ được trao khi Google báo quảng cáo đã xem xong và đạt điều kiện nhận thưởng; đóng sớm, không có quảng cáo hoặc quảng cáo lỗi không trao thưởng và không tiêu mất cơ hội.',
        'Quảng cáo xen kẽ: chỉ hiển thị sau khi đóng hộp thoại dự thảo (lựa chọn dân sự) hoặc sau khi đóng hộp thoại luật mới của thời đại vừa đạt. Yêu cầu hoàn thành hướng dẫn và thời đại đầu tiên, tổng thời gian chơi ít nhất 20 phút, ít nhất 10 phút kể từ quảng cáo toàn màn hình trước đó (có thưởng hoặc xen kẽ), và tối đa 4 quảng cáo xen kẽ mỗi ngày theo lịch cục bộ. Bỏ qua khi khủng hoảng đang hoạt động còn 2 lượt trở xuống, khi khởi chạy ứng dụng, quanh cổng Pro/chuyển thời đại và bất cứ khi nào Pro đang hoạt động.',
        'Trong lúc quảng cáo toàn màn hình hoặc có thưởng đang mở, lối chơi tạm dừng và không tính là thời gian vắng mặt. Giới hạn dùng ngày theo giờ địa phương của thiết bị và bộ đếm cục bộ của Trò chơi; xóa dữ liệu ứng dụng hoặc thay đổi ngày trên thiết bị có thể đặt lại hoặc làm thay đổi các bộ đếm cục bộ này.',
      ),
    ].join(''),
  },
  {
    id: 'ump',
    title: 'Google UMP và lựa chọn đồng ý',
    html: [
      p(
        'Trước khi khởi tạo SDK Google Mobile Ads, bản phát hành chính thức chạy quy trình <code>update_consent_info</code> của Google User Messaging Platform (UMP). Nếu Google báo khu vực của bạn cần sự đồng ý, Trò chơi tải và hiển thị biểu mẫu đồng ý UMP. SDK Mobile Ads chỉ được khởi tạo khi trạng thái đồng ý thu được là <code>NOT_REQUIRED</code> hoặc <code>OBTAINED</code>. Nếu trạng thái vẫn là <code>REQUIRED</code> hoặc chưa xác định — ví dụ biểu mẫu tải lỗi, bị đóng mà không có lựa chọn, hoặc không có mạng — SDK không được khởi tạo và không có quảng cáo nào được tải trong phiên đó. Trò chơi vẫn chơi được khi không có quảng cáo.',
      ),
      ul(
        'Khi bạn gửi lựa chọn trong biểu mẫu UMP, kể cả lựa chọn không đồng ý cho một số mục đích, Google áp dụng lựa chọn của bạn khi phục vụ quảng cáo (ví dụ quảng cáo giới hạn hoặc không cá nhân hóa khi áp dụng theo chính sách của Google). Khi Google báo cần có mục lựa chọn quyền riêng tư, hãy dùng <strong>Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư</strong> để mở biểu mẫu lựa chọn quyền riêng tư UMP và xem lại/thay đổi lựa chọn. Khi Google báo không cần thay đổi lựa chọn quyền riêng tư nào trên thiết bị, Trò chơi hiển thị thông báo ngắn thay vì mở biểu mẫu; nếu biểu mẫu không khả dụng, Trò chơi hiển thị thông báo và bạn có thể dùng điều khiển Google/Android bên dưới.',
        'Cài đặt → Quyền riêng tư → Chính sách quyền riêng tư mở bản tóm tắt trong trò chơi và nút mở Chính sách trực tuyến tại <code>www.tinkerfern.work/privacy/civimorph</code> (URL được hiển thị trên trang). Mở hoặc đọc Chính sách quyền riêng tư không phải là biểu mẫu đồng ý và không thay đổi lựa chọn quảng cáo của bạn.',
        'Bạn cũng có thể kiểm soát quảng cáo qua thiết bị và tài khoản Google: mở Cài đặt Android → Quyền riêng tư → Quảng cáo (cách gọi tùy phiên bản Android và nhà sản xuất) để xóa hoặc đặt lại mã quảng cáo và từ chối cá nhân hóa quảng cáo; quản lý cá nhân hóa quảng cáo trong cài đặt quảng cáo của Google (ví dụ My Ad Center hoặc Google Ads Settings); hoặc mua Pro để tắt quảng cáo trong Trò chơi.',
        'Khai báo An toàn dữ liệu Google Play và thông báo UMP cho EEA, Vương quốc Anh, Thụy Sĩ và các bang Hoa Kỳ được hỗ trợ phải được nhà phát hành cấu hình và xác minh trước khi phát hành; nếu khu vực của bạn không bắt buộc biểu mẫu UMP, Trò chơi sẽ không hiển thị biểu mẫu đó.',
      ),
    ].join(''),
  },
  {
    id: 'google-play-store',
    title: 'Nền tảng cửa hàng Google Play',
    html: [
      p(
        'Civimorph được phân phối qua Google Play. Google Play là nền tảng độc lập của Google: nền tảng xử lý việc cài đặt và cập nhật ứng dụng, thông tin tài khoản Google Play của bạn, đánh giá và xếp hạng, báo cáo trước phát hành và Android vitals (chẩn đoán sự cố và hiệu năng) theo ' +
          googlePrivacy +
          ' và điều khoản Google Play. Hoạt động xử lý đó do Google kiểm soát, không phải chúng tôi.',
      ),
      p(
        'Nếu bạn đăng đánh giá hoặc xếp hạng trên Google Play, nội dung đó có thể hiển thị công khai và với chúng tôi. Chúng tôi có thể thấy nội dung đánh giá công khai và thống kê cửa hàng tổng hợp (như lượt cài đặt, xếp hạng và tóm tắt Android vitals) trong Play Console. Chúng tôi không nhận thông tin tài khoản Google, thông tin thanh toán hay chẩn đoán cá nhân từ Google Play. Bất cứ điều gì bạn đưa vào đánh giá công khai đều là công khai; vui lòng không đưa thông tin cá nhân hoặc nhạy cảm vào đánh giá.',
      ),
      p(
        'Khai báo An toàn dữ liệu trên Google Play được lập theo ' +
          dataSafety +
          ' và phải khớp với phiên bản ứng dụng thực tế và Chính sách này.',
      ),
    ].join(''),
  },
  {
    id: 'no-server',
    title: 'Không có máy chủ, hệ thống tài khoản hay SDK theo dõi của nhà phát hành',
    html: [
      p(
        'Civimorph không có hệ thống tài khoản, đăng nhập, hồ sơ người dùng, trò chuyện, bảng xếp hạng, cơ sở dữ liệu đám mây hay máy chủ nội bộ do nhà phát hành vận hành. Nhà phát hành không nhận tiến trình chơi, mã nhận dạng cục bộ hay dữ liệu quảng cáo của bạn. Trò chơi không chứa SDK phân tích, báo lỗi hay quy kết của nhà phát hành. Các SDK bên thứ ba trong Trò chơi là các tích hợp Google Play Games Services, Google Play Billing và Google Mobile Ads/UMP được mô tả trong Chính sách này.',
      ),
      p(
        'Civimorph giao tiếp trực tiếp với các dịch vụ Google từ thiết bị của bạn. Nếu bản cập nhật sau thêm máy chủ, SDK hoặc dịch vụ xử lý dữ liệu khác của nhà phát hành, chúng tôi sẽ cập nhật Chính sách này và cung cấp lựa chọn khi cần trước khi thay đổi có hiệu lực.',
      ),
    ].join(''),
  },
  {
    id: 'support',
    title: 'Liên lạc hỗ trợ',
    html: [
      p(
        `Trang Liên hệ hỗ trợ trong trò chơi hiển thị địa chỉ email hỗ trợ (${mail}) và nút gửi email; trang cũng ghi chú rằng yêu cầu về dữ liệu cá nhân và quyền riêng tư có thể gửi tới địa chỉ này. Bạn cũng có thể dùng ${contactPage}. Nếu bạn gửi email, chúng tôi nhận địa chỉ email, nội dung tin nhắn, tệp đính kèm bạn chọn gửi và thông tin tiêu đề email thông thường. Chúng tôi chỉ dùng thông tin này để trả lời câu hỏi, khắc phục sự cố được báo, xử lý yêu cầu quyền riêng tư hoặc bảo vệ quyền hợp pháp. Chúng tôi không dùng email hỗ trợ cho tiếp thị và không thêm bạn vào danh sách gửi thư.`,
      ),
      ul(
        'Vui lòng không gửi mật khẩu, thông tin thẻ thanh toán hoặc ngân hàng, số giấy tờ tùy thân, thông tin sức khỏe hoặc dữ liệu cá nhân nhạy cảm khác qua email.',
        'Email hỗ trợ được cung cấp qua nhà cung cấp dịch vụ email; nhà cung cấp xử lý và lưu tin nhắn để chuyển, lọc và bảo vệ hộp thư thay mặt chúng tôi.',
        'Chúng tôi giữ thư từ hỗ trợ chỉ trong thời gian cần thiết để xử lý yêu cầu của bạn và cho các mục đích pháp lý, kế toán hoặc hồ sơ khiếu nại liên quan. Khi mục đích đó kết thúc, chúng tôi xóa theo quy trình thông thường, tùy thuộc chu kỳ sao lưu của nhà cung cấp email.',
        'Bạn có thể yêu cầu chúng tôi xóa hoặc chỉnh sửa thư từ hỗ trợ bất cứ lúc nào theo thông tin liên hệ trong Chính sách này. Một số thư từ có thể cần được giữ khi pháp luật yêu cầu hoặc cho khiếu nại pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'recipients',
    title: 'Bên nhận dữ liệu và nhà cung cấp dịch vụ bên thứ ba',
    html: [
      table(
        'Bên nhận và nhà cung cấp dịch vụ',
        ['Bên nhận', 'Dữ liệu liên quan', 'Mục đích và thông tin quyền riêng tư'],
        [
          [
            'Google Play / Google Play Games Services',
            'Xác thực tài khoản Google; bản lưu trò chơi chứa dữ liệu lưu và mã nhận dạng cục bộ; mở khóa thành tựu; thông tin hồ sơ Play Games hiển thị theo cài đặt của bạn.',
            'Google cung cấp Play Games và lưu dữ liệu trong tài khoản Google của bạn theo ' + googlePrivacy + '.',
          ],
          [
            'Google Play Billing (giao dịch mua Pro)',
            'Mã sản phẩm, trạng thái giao dịch, mã token giao dịch (chuyển cho Google để xác nhận), trạng thái xác nhận và hồ sơ đơn hàng do Google Play nắm giữ.',
            'Google Play xử lý thanh toán và hồ sơ đơn hàng theo điều khoản Google Play và ' +
              googlePrivacy +
              '. Trò chơi chỉ lưu cờ Pro cục bộ.',
          ],
          [
            'Google Mobile Ads (AdMob) và Google UMP',
            'Địa chỉ IP (vị trí gần đúng), mã quảng cáo hoặc mã bộ ứng dụng, tương tác với quảng cáo và ứng dụng, dữ liệu chẩn đoán, lựa chọn đồng ý.',
            'Google và các đối tác quảng cáo xử lý theo mô tả trong ' +
              googlePrivacy +
              ', ' +
              admobDisclosure +
              ' và điều khoản UMP của Google.',
          ],
          [
            'Nền tảng cửa hàng Google Play',
            'Thông tin cài đặt và cập nhật, dữ liệu tài khoản Google Play, đánh giá, xếp hạng, chẩn đoán nền tảng và Android vitals.',
            'Google xử lý độc lập theo ' +
              googlePrivacy +
              ' cho việc phân phối ứng dụng và dịch vụ cửa hàng. Chúng tôi chỉ nhận đánh giá công khai và báo cáo tổng hợp.',
          ],
          [
            'Nhà cung cấp dịch vụ email (hộp thư hỗ trợ)',
            'Địa chỉ email, tin nhắn, tệp đính kèm và tiêu đề email bạn gửi cho chúng tôi.',
            'Xử lý và lưu tin nhắn để vận hành hộp thư hỗ trợ. Chúng tôi chỉ dùng theo mục hỗ trợ.',
          ],
          [
            'Lưu trữ trang web và hạ tầng cho www.tinkerfern.work',
            'Dữ liệu kỹ thuật và lượt xem trang tổng hợp cho trang Chính sách này.',
            'Được xử lý theo <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.',
          ],
        ],
      ),
      p(
        'Chúng tôi không chia sẻ dữ liệu với nhà môi giới dữ liệu, mạng xã hội, nhà cung cấp phân tích, nhà cung cấp báo lỗi hay mạng quảng cáo khác ngoài các dịch vụ Google mô tả trong Chính sách này. Chúng tôi không thể chia sẻ tệp trò chơi cục bộ của bạn với bất kỳ ai trừ khi bạn đăng nhập Play Games (tải bản lưu lên tài khoản Google của bạn) hoặc gửi email hỗ trợ cho chúng tôi. Chúng tôi có thể tiết lộ thông tin khi pháp luật yêu cầu, để bảo vệ quyền và an toàn hoặc liên quan đến khiếu nại pháp lý, theo pháp luật hiện hành.',
      ),
    ].join(''),
  },
  {
    id: 'no-sale',
    title: 'Không bán dữ liệu cá nhân vì tiền',
    html: [
      p(
        'Nhà phát hành không bán dữ liệu cá nhân của bạn để lấy tiền, không cho thuê hay trao đổi dữ liệu cá nhân, không mua dữ liệu về bạn từ nhà môi giới dữ liệu và không đưa ra lợi ích tài chính để đổi lấy dữ liệu cá nhân. Nhà phát hành không nhận dữ liệu lưu, thông tin xác thực Google Play Games, thông tin thanh toán hay dữ liệu quảng cáo ở cấp cá nhân của bạn.',
      ),
      p(
        'Tùy theo khu vực, lựa chọn của bạn và cấu hình quảng cáo, việc SDK Google Mobile Ads tiết lộ mã nhận dạng thiết bị hoặc quảng cáo, địa chỉ IP và tương tác với quảng cáo hoặc ứng dụng cho Google để cá nhân hóa quảng cáo có thể được coi là "chia sẻ" (hoặc "bán" để đổi lấy lợi ích có giá trị khác) theo luật quyền riêng tư của các bang Hoa Kỳ. Khi đó, bạn có thể từ chối bằng <strong>Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư</strong> khi Google UMP cung cấp biểu mẫu lựa chọn quyền riêng tư, điều khiển quảng cáo Android và Google tại Chính sách này, hoặc liên hệ chúng tôi. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của trẻ em dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật.',
      ),
    ].join(''),
  },
  {
    id: 'transfers',
    title: 'Chuyển dữ liệu quốc tế',
    html: [
      p(
        'Nhà phát hành không vận hành máy chủ và không chuyển dữ liệu trò chơi cục bộ của bạn sang quốc gia khác, ngoại trừ qua Google Play Games khi bạn chọn đăng nhập. Thư từ hỗ trợ có thể được nhà cung cấp dịch vụ email của chúng tôi xử lý và lưu tại các quốc gia nơi họ hoặc nhà xử lý phụ hoạt động; chúng tôi áp dụng biện pháp hợp lý để dùng nhà cung cấp có biện pháp bảo vệ phù hợp.',
      ),
      p(
        'Google Play Games, Google Play Billing, Google Play, Google Mobile Ads và Google UMP do Google cung cấp và có thể xử lý dữ liệu tại Hoa Kỳ và các quốc gia khác nơi Google hoặc nhà xử lý phụ hoạt động. Google mô tả biện pháp bảo vệ chuyển dữ liệu (có thể gồm EU–US Data Privacy Framework khi áp dụng, quyết định đầy đủ và Điều khoản hợp đồng chuẩn) trong ' +
          googlePrivacy +
          '. Đối với người dùng EEA, Vương quốc Anh và Thụy Sĩ, việc chuyển dữ liệu liên quan đến quảng cáo ra ngoài các khu vực này được điều chỉnh bởi lựa chọn đồng ý thu thập qua UMP khi sự đồng ý là cơ sở áp dụng. Chúng tôi không kiểm soát hoạt động chuyển dữ liệu độc lập của Google.',
      ),
      p(
        'Đối với người dùng tại Việt Nam, hoạt động xử lý xuyên biên giới của Google có thể liên quan đến việc chuyển dữ liệu cá nhân ra khỏi Việt Nam. Xem mục quyền của bạn tại Việt Nam.',
      ),
    ].join(''),
  },
  {
    id: 'retention',
    title: 'Thời hạn lưu trữ',
    html: [
      p(
        'Chúng tôi giữ dữ liệu cá nhân chỉ trong thời gian cần thiết cho các mục đích mô tả trong Chính sách này hoặc theo yêu cầu của pháp luật. Bảng dưới đây tóm tắt thời hạn lưu trữ cho từng nhóm.',
      ),
      table(
        'Lịch thời hạn lưu trữ',
        ['Dữ liệu', 'Nơi lưu giữ', 'Thời hạn lưu trữ'],
        [
          [
            'Tiến trình chơi, cài đặt, thành tựu cục bộ, bộ nhớ đệm quyền lợi Pro, mã nhận dạng và bộ đếm cục bộ',
            'Thiết bị của bạn (bộ nhớ riêng của ứng dụng)',
            'Cho đến khi bạn dùng Xóa toàn bộ tiến trình, xóa bộ nhớ ứng dụng hoặc gỡ cài đặt Trò chơi (một số tệp cục bộ được giữ lại khi Xóa toàn bộ tiến trình theo mục xóa dữ liệu). Nhà phát hành không giữ bản sao.',
          ],
          [
            'Bản lưu trước và bản sao lưu xung đột',
            'Thiết bị của bạn (<code>save.dat.bak</code>, <code>conflict/</code>)',
            'Bản lưu trước được thay thế ở các lần lưu sau. Bản sao lưu xung đột được dọn khi bản sao lưu mới được ghi và tệp cũ hơn 30 ngày; nếu không, tồn tại đến khi xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Xóa toàn bộ tiến trình giữ lại chúng; xóa bộ nhớ hoặc gỡ cài đặt sẽ xóa chúng.',
          ],
          [
            'Bản lưu và thành tựu Google Play Games',
            'Tài khoản Google / Google Play Games của bạn',
            'Do Google và cài đặt Play Games của bạn kiểm soát. Xóa toàn bộ tiến trình trong ứng dụng yêu cầu Google Play Games xóa bản lưu khi bạn đăng nhập và trực tuyến; Trò chơi không đặt lại thành tựu. Dùng điều khiển Google Play Games cho dữ liệu còn lại.',
          ],
          [
            'Giao dịch mua và hồ sơ đơn hàng Google Play',
            'Google Play và Play Console',
            'Do Google lưu theo chính sách và nghĩa vụ pháp lý của Google. Nhà phát hành chỉ dùng thông tin đơn hàng trong Play Console cho hỗ trợ, hoàn tiền và kế toán; Trò chơi không lưu thông tin này.',
          ],
          [
            'Dữ liệu quảng cáo và chẩn đoán do Google xử lý',
            'Google và các đối tác quảng cáo của Google',
            'Do Google lưu theo ' + googlePrivacy + ' và điều khoản AdMob. Nhà phát hành chỉ nhận báo cáo tổng hợp.',
          ],
          [
            'Thư từ hỗ trợ',
            'Hộp thư hỗ trợ và nhà cung cấp email',
            'Chỉ trong thời gian cần thiết để xử lý yêu cầu và cho hồ sơ pháp lý, kế toán hoặc khiếu nại liên quan; sau đó xóa theo quy trình thông thường, tùy thuộc chu kỳ sao lưu của nhà cung cấp và nghĩa vụ lưu trữ pháp lý.',
          ],
          [
            'Dữ liệu trang web cho trang Chính sách này',
            'Hạ tầng trang web TinkerFern',
            'Theo <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>.',
          ],
        ],
      ),
    ].join(''),
  },
  {
    id: 'deletion',
    title: 'Xóa dữ liệu và lựa chọn của bạn',
    html: [
      p(
        'Bạn có thể xóa dữ liệu và kiểm soát quyền riêng tư qua Trò chơi, cài đặt Android, điều khiển của Google và địa chỉ liên hệ của chúng tôi:',
      ),
      ul(
        '<strong>Xóa toàn bộ tiến trình trong Trò chơi:</strong> mở menu → <strong>Cài đặt</strong> → <strong>Xóa toàn bộ tiến trình</strong> và xác nhận. Hộp thoại xác nhận giải thích rằng thao tác này bắt đầu lại: xóa tiến trình trên thiết bị này và yêu cầu Google Play xóa bản lưu đám mây, trong khi cài đặt, giao dịch mua và bản sao lưu xung đột được giữ lại. Trò chơi đặt lại thời gian chơi, tiến độ hướng dẫn, nhật ký đã xem và bộ nhớ đệm thành tựu cục bộ, xóa mã bản lưu đã đồng bộ gần nhất, gọi Google Play Games để xóa bản lưu trò chơi (chỉ khi bạn đăng nhập và trực tuyến; yêu cầu này bất đồng bộ và có thể không hoàn tất khi ngoại tuyến) và ghi bản lưu cục bộ mới. Thao tác giữ lại cài đặt, cờ Pro cục bộ, mã thiết bị cục bộ ngẫu nhiên, bộ đếm tăng tốc/quảng cáo theo ngày và các bản sao lưu xung đột hiện có. Thao tác không xóa thành tựu Play Games, hồ sơ giao dịch Google Play hay dữ liệu quảng cáo Google.',
        '<strong>Xóa bộ nhớ ứng dụng:</strong> Cài đặt Android → Ứng dụng → Civimorph → Bộ nhớ → Xóa bộ nhớ sẽ xóa các tệp riêng của ứng dụng, gồm bản lưu, cài đặt, cờ Pro cục bộ, mã nhận dạng, bản sao lưu xung đột và bộ đếm.',
        '<strong>Gỡ cài đặt:</strong> gỡ cài đặt Trò chơi cũng xóa bộ nhớ riêng của ứng dụng. Cài đặt lại sẽ bắt đầu trò chơi cục bộ mới; Pro có thể được khôi phục qua Google Play khi trực tuyến và bản lưu đám mây được khôi phục nếu bạn đăng nhập lại.',
        '<strong>Dữ liệu Google Play Games:</strong> dùng Google Play Games / điều khiển Tài khoản Google để quản lý hồ sơ Play Games, thành tựu và bản lưu. Nếu yêu cầu Xóa toàn bộ tiến trình trong ứng dụng không xóa được bản lưu (ví dụ vì ngoại tuyến hoặc đã đăng xuất), hãy xóa trong Google Play Games. Nhà phát hành không thể truy cập hoặc xóa trực tiếp dữ liệu tài khoản Google của bạn.',
        '<strong>Giao dịch mua Google Play và dữ liệu quảng cáo:</strong> lịch sử đơn hàng và hoàn tiền Google Play được xử lý qua hỗ trợ Google Play / lịch sử đơn hàng của bạn; dữ liệu quảng cáo được kiểm soát qua Cài đặt Android → Quyền riêng tư → Quảng cáo, cài đặt quảng cáo Google và lựa chọn UMP mô tả trong Chính sách này. Nhà phát hành không thể xóa dữ liệu do Google nắm giữ thay bạn.',
        '<strong>Thư từ hỗ trợ:</strong> gửi email để yêu cầu truy cập, chỉnh sửa hoặc xóa thư từ hỗ trợ bạn đã gửi. Chúng tôi có thể xác minh bằng cách trả lời từ địa chỉ email bạn đã dùng; chúng tôi chỉ giữ lại phần pháp luật yêu cầu hoặc cho phép cho khiếu nại pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'security',
    title: 'Bảo mật và ứng phó sự cố',
    html: [
      ul(
        'Tệp cục bộ được lưu trong bộ nhớ riêng của ứng dụng Android, được bảo vệ bởi hộp cát ứng dụng của hệ điều hành. Sao lưu Android bị tắt cho Trò chơi.',
        'Tệp lưu được nén gzip với giá trị toàn vẹn SHA-256 để phát hiện hỏng dữ liệu. Tệp không được mã hóa và không có bảo vệ chống giả mạo; người có quyền truy cập vào thiết bị đang mở khóa hoặc đã root có thể đọc hoặc sửa tệp cục bộ. Bộ nhớ đệm quyền lợi Pro cục bộ chỉ mang tính tham khảo, không phải ranh giới bảo mật; Google Play là nơi xác định giao dịch mua.',
        'Các SDK Google Play Games, Google Play Billing và Google Mobile Ads kết nối với Google qua kết nối mạng được mã hóa khi truyền (TLS/HTTPS) theo thực tiễn bảo mật của Google. Nhà phát hành không có máy chủ để bảo vệ và không thể kiểm tra hạ tầng của Google.',
        'Chúng tôi bảo vệ thư từ hỗ trợ bằng biện pháp quản lý và kỹ thuật hợp lý, gồm giới hạn quyền truy cập cho người được ủy quyền và dùng tính năng bảo mật tài khoản của dịch vụ email.',
        'Không phương thức lưu trữ hoặc truyền tải nào an toàn tuyệt đối. Nếu bạn cho rằng thiết bị hoặc dữ liệu của mình bị xâm phạm, hãy liên hệ chúng tôi và nhà sản xuất thiết bị hoặc Google khi phù hợp.',
      ),
      p(
        'Nếu chúng tôi biết được vi phạm dữ liệu cá nhân ảnh hưởng đến dữ liệu do chúng tôi kiểm soát (ví dụ hộp thư hỗ trợ), chúng tôi sẽ điều tra, ngăn chặn sự cố, đánh giá rủi ro và thông báo cho người bị ảnh hưởng và/hoặc cơ quan có thẩm quyền theo pháp luật hiện hành. Trò chơi không có tài khoản người dùng của nhà phát hành nên chúng tôi có thể không nhận dạng hoặc liên hệ trực tiếp từng người chơi; khi pháp luật yêu cầu thông báo, chúng tôi có thể công bố thông tin trên trang này và cập nhật trang Google Play nếu áp dụng. Google chịu trách nhiệm về sự cố ảnh hưởng đến dịch vụ và nền tảng của Google.',
      ),
    ].join(''),
  },
  {
    id: 'permissions',
    title: 'Quyền truy cập, dữ liệu nhạy cảm và thanh toán',
    html: [
      p(
        'Manifest Android hợp nhất bao gồm: truy cập mạng và trạng thái mạng (<code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>); rung (<code>VIBRATE</code>); thanh toán Google Play (<code>com.android.vending.BILLING</code>); mã quảng cáo và quyền Dịch vụ Quảng cáo của Android Privacy Sandbox từ SDK Google Mobile Ads (<code>android.permission.AD_ID</code>, <code>com.google.android.gms.permission.AD_ID</code>, <code>ACCESS_ADSERVICES_AD_ID</code>, <code>ACCESS_ADSERVICES_ATTRIBUTION</code>, <code>ACCESS_ADSERVICES_TOPICS</code>); quyền đánh thức và dịch vụ nền từ thư viện Google Play services (<code>WAKE_LOCK</code>, <code>FOREGROUND_SERVICE</code>); và quyền bộ nhận động nội bộ của ứng dụng. Trò chơi không yêu cầu quyền danh bạ, máy ảnh, micrô, vị trí chính xác hoặc gần đúng, bộ nhớ, điện thoại, SMS hay lịch. Rung chỉ dùng cho phản hồi xúc giác và có thể tắt trong Cài đặt. Sao lưu Android bị tắt.',
      ),
      p(
        'Chúng tôi không cố ý thu thập hoặc xử lý dữ liệu cá nhân thuộc loại đặc biệt hoặc nhạy cảm như dữ liệu sức khỏe hay sinh trắc học, dữ liệu di truyền, vị trí chính xác, số giấy tờ tùy thân, nguồn gốc chủng tộc hoặc dân tộc, quan điểm chính trị, tín ngưỡng tôn giáo, tư cách thành viên công đoàn, đời sống tình dục hoặc xu hướng tình dục, hay hồ sơ tội phạm. Vui lòng không gửi các dữ liệu đó cho chúng tôi.',
        'Google Play xử lý thanh toán; Trò chơi không bao giờ nhận hoặc lưu thẻ thanh toán, tài khoản ngân hàng hay địa chỉ thanh toán và chỉ lưu cờ Pro cục bộ. Google Play có thể thu thập thông tin mua hàng và đơn hàng theo điều khoản riêng của Google.',
      ),
    ].join(''),
  },
  {
    id: 'children',
    title: 'Quyền riêng tư của trẻ em và yêu cầu về độ tuổi',
    html: [
      p(
        'Civimorph là trò chơi chiến lược dành cho đối tượng phổ thông. Trò chơi không hướng đến trẻ em dưới 13 tuổi, không tham gia chương trình Gia đình của Google Play và không có tính năng xã hội hay quảng cáo hướng đến trẻ em. Trò chơi không có màn hình xác minh độ tuổi.',
      ),
      p(
        'Chúng tôi không cố ý thu thập thông tin cá nhân của trẻ em dưới 13 tuổi. Nếu bạn dưới độ tuổi được phép tự đồng ý xử lý dữ liệu tại quốc gia của mình (ví dụ dưới 13 tuổi tại Hoa Kỳ, dưới 13 đến 16 tuổi tại EEA hoặc Vương quốc Anh tùy quốc gia, hoặc độ tuổi khác theo luật địa phương), vui lòng chỉ dùng Trò chơi với cha mẹ hoặc người giám hộ và không gửi email cho chúng tôi khi không có sự tham gia của họ. Nếu bạn tin rằng một trẻ em đã dùng Trò chơi hoặc gửi thông tin cá nhân cho chúng tôi, hãy liên hệ; chúng tôi sẽ xóa thư từ hỗ trợ và giúp bạn dùng công cụ của Google đối với dữ liệu do Google nắm giữ.',
      ),
      p(
        'Nếu sau này chúng tôi quyết định hướng Trò chơi đến trẻ em hoặc đối tượng hỗn hợp, trước tiên chúng tôi sẽ triển khai màn hình kiểm tra độ tuổi theo yêu cầu (như màn hình tuổi trung lập), yêu cầu của chính sách Gia đình Google Play, chỉ dùng phiên bản SDK quảng cáo tự chứng nhận cho yêu cầu hướng đến trẻ em, cách đối xử quảng cáo hướng đến trẻ em không có quảng cáo dựa trên sở thích hay tiếp thị lại, không thu thập mã quảng cáo từ trẻ em, sự đồng ý có thể xác minh của cha mẹ khi luật yêu cầu và cập nhật Chính sách trước khi phát hành. Phiên bản này không tuyên bố tuân thủ quảng cáo hướng đến trẻ em hoặc chương trình Gia đình Google Play.',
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
        'quyền xóa dữ liệu, hạn chế xử lý và phản đối việc xử lý dựa trên lợi ích hợp pháp (gồm tiếp thị trực tiếp, hoạt động chúng tôi không thực hiện);',
        'quyền chuyển dữ liệu khi việc xử lý dựa trên sự đồng ý hoặc hợp đồng và được thực hiện tự động;',
        'quyền rút lại sự đồng ý bất cứ lúc nào mà không ảnh hưởng đến hoạt động xử lý hợp pháp trước đó (gồm sự đồng ý quảng cáo qua Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi UMP cung cấp biểu mẫu hoặc qua điều khiển quảng cáo Android/Google);',
        'quyền không bị đưa ra quyết định chỉ dựa trên xử lý tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể;',
        'quyền khiếu nại đến cơ quan giám sát (cơ quan bảo vệ dữ liệu địa phương tại EEA, Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO) hoặc Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC)).',
      ),
      p(
        'Chúng tôi phản hồi yêu cầu không chậm trễ quá mức và trong vòng một tháng; thời hạn này có thể được kéo dài thêm hai tháng đối với yêu cầu phức tạp hoặc số lượng lớn, với thông báo trong vòng một tháng. Yêu cầu thường miễn phí trừ khi rõ ràng vô căn cứ hoặc quá mức. Dữ liệu trò chơi cục bộ vẫn trên thiết bị của bạn và nhà phát hành không nắm giữ; thư từ hỗ trợ do chúng tôi kiểm soát. Đối với dữ liệu Google Play Games, Google Play Billing, nền tảng Google Play và AdMob, Google là bên cần liên hệ cho dữ liệu do Google kiểm soát và chúng tôi sẽ hỗ trợ khi pháp luật yêu cầu. Cơ sở pháp lý của chúng tôi được nêu tại mục mục đích và cơ sở pháp lý.',
      ),
    ].join(''),
  },
  {
    id: 'rights-us',
    title: 'Quyền của bạn tại Hoa Kỳ',
    html: [
      p(
        'Nếu bạn cư trú tại California, Đạo luật Quyền riêng tư Người tiêu dùng California được sửa đổi bởi Đạo luật Quyền riêng tư California (CCPA/CPRA) cho bạn quyền biết và truy cập các nhóm và phần cụ thể của thông tin cá nhân chúng tôi đã thu thập, quyền xóa, quyền đính chính, quyền từ chối việc bán hoặc chia sẻ thông tin cá nhân, quyền hạn chế sử dụng và tiết lộ thông tin cá nhân nhạy cảm (chúng tôi không cố ý thu thập thông tin cá nhân nhạy cảm) và quyền không bị phân biệt đối xử khi thực hiện các quyền này. Bạn có thể dùng người đại diện được ủy quyền theo mục thực hiện quyền bên dưới. Chúng tôi cố gắng phản hồi trong 45 ngày và có thể gia hạn một lần tối đa 45 ngày kèm thông báo.',
      ),
      p(
        'Các nhóm, nguồn, mục đích và bên nhận thông tin cá nhân được mô tả trong Chính sách này. Nhà phát hành không bán thông tin cá nhân của bạn để lấy tiền. Vì SDK Google Mobile Ads có thể tiết lộ mã nhận dạng, địa chỉ IP và tương tác với quảng cáo hoặc ứng dụng cho Google để cá nhân hóa quảng cáo khi được phép, việc này có thể được coi là "chia sẻ" hoặc "bán" theo luật California và các bang khác. Bạn có thể từ chối qua <strong>Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư</strong> khi Google UMP cung cấp biểu mẫu lựa chọn quyền riêng tư, qua điều khiển quảng cáo Android và Google tại Chính sách này, hoặc bằng cách liên hệ chúng tôi. Đối với trang web này, tín hiệu từ chối ở cấp trình duyệt như Global Privacy Control được xử lý theo chính sách quyền riêng tư của trang web TinkerFern.',
      ),
      p(
        'Cư dân các bang khác của Hoa Kỳ có luật quyền riêng tư toàn diện (ví dụ Colorado, Connecticut, Virginia, Utah, Texas, Oregon, Montana và các bang khác khi có hiệu lực) có thể có quyền truy cập, đính chính, xóa, nhận bản sao, từ chối quảng cáo nhắm mục tiêu, bán hoặc tạo hồ sơ, và khiếu nại quyết định từ chối. Chúng tôi tôn trọng các quyền áp dụng khi thuộc phạm vi các luật đó. Chúng tôi không cố ý bán hoặc chia sẻ thông tin cá nhân của người tiêu dùng dưới 16 tuổi khi chưa có sự cho phép theo yêu cầu của pháp luật, không dùng thông tin cá nhân cho lợi ích tài chính và nhà phát hành không tạo hồ sơ gây hậu quả pháp lý hoặc tương tự đáng kể.',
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
          '. Đối với dữ liệu do Google Play, Google Play Games hoặc Google Ads nắm giữ, hãy dùng điều khiển của Google được mô tả trong Chính sách này. Nếu không hài lòng, bạn có thể khiếu nại đến cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam theo pháp luật. Chúng tôi sẽ tuân thủ các nghĩa vụ nộp hồ sơ đánh giá tác động và chuyển dữ liệu xuyên biên giới theo thời hạn pháp luật. Hoạt động xử lý xuyên biên giới của Google được mô tả tại mục chuyển dữ liệu quốc tế.',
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
        '<strong>Úc:</strong> Luật Quyền riêng tư 1988 và Nguyên tắc Quyền riêng tư của Úc cho bạn quyền truy cập, đính chính thông tin cá nhân và khiếu nại đến OAIC. Bộ Quy tắc Quyền riêng tư Trực tuyến cho Trẻ em 2026 được đăng ký ngày 10 tháng 12 năm 2026 và có hiệu lực từ ngày 10 tháng 12 năm 2027 (ít nhất 12 tháng sau ngày đăng ký); bộ quy tắc áp dụng cho dịch vụ trực tuyến có khả năng được trẻ em và người dưới 18 tuổi truy cập. Chúng tôi sẽ đánh giá và triển khai mọi yêu cầu áp dụng trước khi bộ quy tắc có hiệu lực.',
        '<strong>Nhật Bản:</strong> theo APPI, bạn có thể yêu cầu công bố, chỉnh sửa, tạm dừng sử dụng hoặc ngừng cung cấp cho bên thứ ba và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân (PPC). Hướng dẫn của PPC thường yêu cầu sự đồng ý của người đại diện theo pháp luật đối với trẻ em khoảng 12 đến 15 tuổi trở xuống, tùy dữ liệu và hoàn cảnh.',
        '<strong>Hàn Quốc:</strong> theo PIPA, bạn có quyền truy cập, chỉnh sửa, xóa, tạm dừng xử lý, rút lại sự đồng ý và khiếu nại đến Ủy ban Bảo vệ Thông tin Cá nhân (PIPC). Cần sự đồng ý của người đại diện theo pháp luật để xử lý dữ liệu cá nhân của trẻ dưới 14 tuổi và các yêu cầu chuyển dữ liệu xuyên biên giới cũng áp dụng.',
        '<strong>Thụy Sĩ:</strong> quyền theo FADP được mô tả tại mục EEA, Vương quốc Anh và Thụy Sĩ.',
        'Các quốc gia khác có thể quy định thêm quyền; hãy liên hệ chúng tôi và chúng tôi sẽ xử lý yêu cầu theo pháp luật địa phương áp dụng.',
      ),
    ].join(''),
  },
  {
    id: 'exercise-rights',
    title: 'Cách thực hiện quyền, người đại diện được ủy quyền và khiếu nại',
    html: [
      p(`Gửi yêu cầu đến ${mail} với tiêu đề "Civimorph Privacy Request". Vui lòng cho chúng tôi biết:`),
      ul(
        'quyền bạn muốn thực hiện (ví dụ truy cập, đính chính, xóa, phản đối hoặc rút lại sự đồng ý);',
        'quốc gia hoặc bang bạn cư trú để chúng tôi áp dụng quy trình pháp lý phù hợp;',
        'địa chỉ email bạn đã dùng để liên hệ hỗ trợ và ngày hoặc tiêu đề gần đúng của tin nhắn, nếu yêu cầu liên quan đến thư từ hỗ trợ;',
        'yêu cầu liên quan đến dữ liệu thiết bị cục bộ, dữ liệu đám mây Play Games, dữ liệu Play Billing/đơn hàng, dữ liệu quảng cáo hay thư từ hỗ trợ.',
      ),
      p(
        'Chúng tôi có thể xác minh yêu cầu bằng cách đề nghị bạn trả lời từ địa chỉ email đang giữ thư từ hoặc cung cấp thông tin cần thiết để tìm hồ sơ. Chúng tôi sẽ không yêu cầu giấy tờ tùy thân của chính phủ trừ khi thực sự cần thiết để xác minh yêu cầu, và sẽ không bao giờ yêu cầu mật khẩu Google của bạn. Đối với dữ liệu cục bộ, cách nhanh nhất là Xóa toàn bộ tiến trình trong ứng dụng, xóa bộ nhớ ứng dụng hoặc gỡ cài đặt. Đối với dữ liệu Google Play Games, Play Billing, Google Play và quảng cáo, nhà phát hành không nhận hồ sơ cá nhân và không thể truy cập tài khoản Google của bạn; chúng tôi sẽ chỉ cho bạn điều khiển của Google (Lựa chọn quyền riêng tư khi UMP cung cấp, cài đặt quảng cáo Android, cài đặt quảng cáo Google, cài đặt Google Play Games và hỗ trợ/lịch sử đơn hàng Google Play) và hỗ trợ khi pháp luật yêu cầu.',
      ),
      p(
        'Bạn có thể dùng người đại diện được ủy quyền để gửi yêu cầu thay mình. Chúng tôi có thể yêu cầu văn bản ủy quyền có chữ ký của bạn cho phép người đại diện hành động thay bạn, và có thể liên hệ trực tiếp với bạn để xác minh danh tính và ủy quyền. Đối với yêu cầu tại California, người đại diện phải được bạn ủy quyền và, nếu là pháp nhân thương mại, phải đăng ký với Bộ trưởng Ngoại vụ California theo yêu cầu của CCPA; chúng tôi có thể từ chối yêu cầu từ người đại diện không cung cấp được bằng chứng ủy quyền. Nếu bạn ở Hoa Kỳ và chúng tôi từ chối yêu cầu, bạn có thể khiếu nại bằng cách trả lời phản hồi của chúng tôi trong vòng 30 ngày hoặc thời hạn nêu trong phản hồi. Chúng tôi sẽ xem xét khiếu nại, giải thích bằng văn bản và, nếu khiếu nại bị từ chối, cho biết cách khiếu nại đến Tổng chưởng lý bang của bạn. Chính sách này có bằng tiếng Anh và tiếng Việt; hãy liên hệ chúng tôi nếu bạn cần định dạng tiếp cận thuận tiện hơn.',
      ),
    ].join(''),
  },
  {
    id: 'tracking-signals',
    title: 'Cookie, công nghệ theo dõi và tín hiệu từ chối',
    html: [
      p(
        'Trò chơi là ứng dụng Android, không phải trang web. Trò chơi không dùng cookie trình duyệt, web beacon hay pixel theo dõi. Trò chơi dùng các tệp cục bộ mô tả trong Chính sách này và các SDK Google Play Games, Billing và Mobile Ads mô tả trong Chính sách này, có thể lưu và truy cập mã nhận dạng trên thiết bị theo chính sách của Google. Điều khiển mã quảng cáo của Android là cách từ chối chính ở cấp thiết bị đối với quảng cáo; lựa chọn quyền riêng tư trong ứng dụng có tại Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư khi Google UMP cung cấp.',
      ),
      p(
        'Trang Chính sách này được lưu trữ trên tinkerfern.work. Lượt truy cập trang web được điều chỉnh bởi <a href="/privacy">chính sách quyền riêng tư của trang web TinkerFern</a>: trang không đặt cookie theo dõi hoặc quảng cáo, chỉ lưu tùy chọn cục bộ (chủ đề, mã công cụ yêu thích và gần đây) trong localStorage, và trên tên miền sản xuất dùng Vercel Web Analytics không cookie cho lượt xem trang tổng hợp và sự kiện trong danh sách cho phép. Trang web loại trừ khỏi phân tích những khách truy cập gửi tín hiệu Do Not Track hoặc Global Privacy Control theo chính sách đó. Các tín hiệu trình duyệt này không tự động thay đổi sự đồng ý quảng cáo trong ứng dụng; hãy dùng lựa chọn quyền riêng tư UMP hoặc điều khiển Android/Google cho Trò chơi.',
      ),
    ].join(''),
  },
  {
    id: 'automated-decisions',
    title: 'Quyết định tự động và tạo hồ sơ',
    html: [
      p(
        'Nhà phát hành không dùng dữ liệu cá nhân của bạn cho quyết định tự động tạo ra hậu quả pháp lý hoặc tương tự đáng kể và không tạo hồ sơ về bạn. Cơ chế trò chơi, quy tắc bản lưu, giới hạn tần suất quảng cáo và bộ đếm cục bộ là các quy tắc xác định được áp dụng cục bộ trên thiết bị, không phải quyết định về đặc điểm cá nhân của bạn.',
      ),
      p(
        'Google có thể dùng dữ liệu để phân phối quảng cáo, đo lường và phòng chống gian lận, bao gồm quảng cáo dựa trên sở thích khi sự đồng ý và lựa chọn cho phép. Hoạt động xử lý đó được mô tả trong chính sách của Google; bạn có thể kiểm soát qua biểu mẫu UMP, <strong>Cài đặt → Quyền riêng tư → Lựa chọn quyền riêng tư</strong> khi được cung cấp, cài đặt quảng cáo Android và cài đặt quảng cáo Google.',
      ),
    ].join(''),
  },
  {
    id: 'changes',
    title: 'Thay đổi Chính sách quyền riêng tư này',
    html: [
      p(
        'Chúng tôi có thể cập nhật Chính sách quyền riêng tư này để phản ánh thay đổi của Trò chơi, tích hợp Google, yêu cầu pháp lý hoặc thực tiễn của nhà phát hành. Chính sách cập nhật sẽ được đăng trên trang này với số phiên bản, ngày hiệu lực và ngày cập nhật mới, và liên kết chính sách trong Trò chơi cùng trang Google Play sẽ được cập nhật trước hoặc khi thay đổi có hiệu lực. Nếu có thay đổi quan trọng, chúng tôi sẽ thông báo theo yêu cầu của pháp luật và, nếu thay đổi dựa trên sự đồng ý, sẽ xin lại sự đồng ý trước khi thay đổi có hiệu lực.',
      ),
      p(
        'Trò chơi không có hệ thống tài khoản nhà phát hành hay danh sách gửi thư nên chúng tôi không thể gửi email riêng về thay đổi chính sách. Vui lòng xem lại trang này định kỳ. Nếu bạn không đồng ý với chính sách cập nhật, bạn có thể ngừng dùng Trò chơi, xóa tiến trình, xóa dữ liệu cục bộ và gỡ cài đặt Trò chơi, đồng thời dùng điều khiển của Google đối với dữ liệu do Google nắm giữ.',
      ),
    ].join(''),
  },
  {
    id: 'complaints',
    title: 'Khiếu nại và cơ quan quản lý',
    html: [
      p(
        'Vui lòng liên hệ chúng tôi trước để chúng tôi cố gắng giải quyết mối quan ngại của bạn. Bạn cũng có quyền khiếu nại đến cơ quan bảo vệ dữ liệu hoặc quyền riêng tư, bao gồm: cơ quan bảo vệ dữ liệu địa phương tại EEA; Văn phòng Ủy viên Thông tin Vương quốc Anh (ICO); Ủy viên Liên bang về Bảo vệ dữ liệu và Thông tin Thụy Sĩ (FDPIC); Cơ quan Bảo vệ Quyền riêng tư California hoặc Tổng chưởng lý California hoặc Tổng chưởng lý bang khác; cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền của Việt Nam; Cơ quan Quốc gia về Bảo vệ Dữ liệu của Brazil (ANPD); Văn phòng Ủy viên Quyền riêng tư Canada hoặc Commission d&rsquo;accès à l&rsquo;information du Québec; Văn phòng Ủy viên Thông tin Úc (OAIC); Ủy ban Bảo vệ Thông tin Cá nhân Nhật Bản (PPC); và Ủy ban Bảo vệ Thông tin Cá nhân Hàn Quốc (PIPC).',
      ),
      p(
        'Chính sách này không phải hợp đồng và không giới hạn bất kỳ quyền bắt buộc nào của bạn theo pháp luật hiện hành. Chính sách được điều chỉnh bởi pháp luật áp dụng cho nhà phát hành và, khi bắt buộc, pháp luật nơi bạn cư trú.',
      ),
    ].join(''),
  },
  {
    id: 'document-status',
    title: 'Phiên bản, ngày hiệu lực và ngôn ngữ',
    html: [
      p(
        '<strong>Phiên bản 1.0</strong>, có hiệu lực và cập nhật lần cuối ngày 30 tháng 12 năm 2026. Đây là Chính sách cho Civimorph: Merge &amp; Evolve phiên bản 2.0.0 cho Android và thay thế mọi phiên bản trước đó của Chính sách này cho Trò chơi. Chính sách mô tả các tích hợp Google Play chính thức và thực tiễn dữ liệu cục bộ trong cấu hình phát hành hiện tại. Trước khi bật dịch vụ, SDK, tính năng thanh toán, mạng quảng cáo hoặc xử lý dữ liệu mới, chúng tôi sẽ cập nhật Chính sách này và khai báo An toàn dữ liệu trên Google Play, đồng thời xin sự đồng ý khi pháp luật yêu cầu.',
      ),
      p(
        'Chính sách này được công bố tại <a href="https://www.tinkerfern.work/vi/privacy/civimorph">www.tinkerfern.work/vi/privacy/civimorph</a> (tiếng Việt) và <a href="https://www.tinkerfern.work/privacy/civimorph">www.tinkerfern.work/privacy/civimorph</a> (tiếng Anh). Trang Chính sách quyền riêng tư trong trò chơi có nút mở Chính sách trực tuyến này. Phiên bản tiếng Anh và tiếng Việt được dự định tương đương và cập nhật cùng nhau. Nếu có sự không nhất quán và pháp luật hiện hành cho phép, phiên bản tiếng Anh được ưu tiên.',
      ),
      p(`Đối với câu hỏi hoặc yêu cầu về quyền riêng tư, hãy liên hệ ${mail} hoặc dùng ${contactPage}.`),
    ].join(''),
  },
];
