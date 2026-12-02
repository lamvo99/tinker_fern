# Báo cáo audit và backlog task cho OpenCode — tinkerfern.work

Audit ngày 02/12/2026 · Mục tiêu của site: kéo traffic bằng công cụ miễn phí, gắn quảng cáo, chuyển người dùng sang app desktop/Android.

## 1. Tóm tắt điều hành

Nền tảng kỹ thuật và định vị “local-first, không upload” của site khá tốt, nhưng site chưa sẵn sàng để kiếm tiền và đẩy người dùng sang app. Sáu điểm nghẽn lớn nhất:

1. Canonical và link nội bộ mâu thuẫn host (apex và www); chưa có sitemap.xml/robots.txt.
2. Bề mặt SEO quá nhỏ: 15 tool, 3 guide; Text Toolkit gộp nhiều ý định tìm kiếm vào một trang.
3. Funnel sang app đang rỗng: /apps ghi “Verified listings: 0”, không có link tải, trang tool không có CTA.
4. Chưa thấy analytics, chưa có hạ tầng quảng cáo (slot, consent, ads.txt); copy về privacy sẽ mâu thuẫn khi gắn ads.
5. Nhóm tool ảnh yếu nhất: 1 file mỗi lần, PNG nén bằng canvas có thể ra file lớn hơn, chưa có HEIC/AVIF/batch.
6. Metadata chưa tối ưu: title/description một số trang quá dài, mọi trang dùng chung một ảnh OG, title trang chủ không có từ khoá.

### Điểm mạnh nên giữ

- Mọi trang đều có title, description, canonical, Open Graph, Twitter Card, robots, viewport, theme-color.
- Cấu trúc trang tool nhất quán: H1, breadcrumb, How it works, bảng giới hạn, Privacy, FAQ, mục lục, Related tools.
- Có skip link, breadcrumb, phím tắt “/” mở search, trang category và guide.
- Copy trung thực và có chiều sâu kỹ thuật: strict JSON, Base64 an toàn với UTF-8, Web Crypto cho password, kiểm tra contrast cho QR, tự báo khi PNG nén xong lại to hơn, kiểm tra MIME thật.
- Có “Content reviewed” trên từng trang, tốt cho tín hiệu độ mới.

### Bảng đánh giá nhanh

| Hạng mục | Đánh giá | Ghi chú |
| --- | --- | --- |
| SEO kỹ thuật | Khá | Đủ thẻ meta, nhưng host mâu thuẫn, chưa có sitemap/robots, OG dùng chung |
| SEO nội dung | Yếu | 15 tool, 3 guide; khối Privacy lặp; trang tool chưa link ngược tới guide |
| UI/UX | Khá (chưa xác minh trực quan) | Cấu trúc rõ, a11y cơ bản tốt; cần test thật trên mobile và screenshot |
| Chức năng | Logic tốt, tính năng nông | Đúng và trung thực nhưng ít tính năng hơn đối thủ, nhất là nhóm ảnh |
| Sẵn sàng kiếm tiền | Chưa có | Không thấy slot ads, consent, ads.txt |
| Funnel sang app | Chưa có | /apps rỗng, không CTA trong tool |
| Analytics | Chưa thấy | Chưa đo được tool\_success hay CTA click |
| Accessibility | Khá | Có skip link, breadcrumb; cần chạy axe và test bàn phím |

### Danh sách phát hiện và task xử lý

| ID | Phát hiện | Mức | Task |
| --- | --- | --- | --- |
| F-01 | canonical và og:url trỏ tinkerfern.work, nhưng site và mọi link nội bộ dùng www.tinkerfern.work | Cao | T1.1 |
| F-02 | Chưa có sitemap.xml/robots.txt (theo owner; chưa xác minh được từ phía tôi) | Cao | T1.2 |
| F-03 | Title trang chủ không có từ khoá; /tools title khoảng 75 ký tự và description khoảng 215 ký tự; một số title tool dài 63–71 ký tự | Trung | T1.3 |
| F-04 | og:image và og:image:alt giống nhau trên mọi trang | Trung | T1.4 |
| F-05 | /apps có 0 listing nhưng vẫn index,follow và nằm trên menu | Cao | T1.6, T4.1 |
| F-06 | Không có CTA app trong trang tool, không có link tải | Cao | T4.2 |
| F-07 | Khối Privacy gần như giống hệt trên mọi trang tool; trang JSON formatter không link tới guide JSON | Trung | T1.8 |
| F-08 | Chưa thấy analytics/ads/consent; copy “no analytics payload” cần chỉnh khi gắn ads | Cao | T2.1, T3.1 |
| F-09 | Image Compressor: 1 file/lần, PNG canvas có thể to hơn, không AVIF/HEIC/batch | Cao | F1 |
| F-10 | Text Toolkit gộp nhiều ý định tìm kiếm | Trung | F4 |
| F-11 | JSON formatter: giới hạn 1 MiB, không tree view, không sort keys, không nhảy tới dòng lỗi | Thấp–Trung | F3 |
| F-12 | Badge “Local processing” lặp 2 lần mỗi trang tool; chưa có CTA hay trạng thái kết quả rõ | Thấp | T5.2 |
| F-13 | Trang chủ chỉ liệt kê 8/15 tool và không có tool ảnh; H1 chung chung | Trung | T5.1 |
| F-14 | Chỉ có tiếng Anh, chưa có hreflang | Thấp (giai đoạn sau) | C3 |
| F-15 | Chưa rõ /search có noindex hay không | Trung | T1.6 |

### Giới hạn của lần audit này (đọc kỹ)

- Tôi đã đọc 8 trang: trang chủ, /tools, /category/image, /apps, /tools/json-formatter, /tools/image-compressor, /tools/qr-generator, /guides/json-formatting-validation. Các trang còn lại được suy từ cấu trúc chung.
- Tôi không có repo, không render được giao diện, không chạy JavaScript, không đo Lighthouse. UI/UX và chức năng được đánh giá qua cấu trúc và mô tả trên trang, chưa test tương tác thật. Vì vậy T0.2, T5.0 và T9.1 yêu cầu OpenCode đo và test thật rồi báo lại.
- Tôi không mở được /robots.txt và /sitemap.xml (công cụ chỉ mở URL đã xuất hiện trong kết quả). Tôi dựa vào việc bạn cho biết chưa có sitemap; T1.2 sẽ xác minh.
- Tôi không thấy JSON-LD, HTTP headers, favicon, service worker. Các task liên quan đều có bước “xác minh hiện trạng trước”.
- Không có dữ liệu traffic hay từ khoá, nên thứ tự ưu tiên tool mới là suy luận; cần xác nhận bằng Google Search Console và công cụ từ khoá trước khi build (task N0).

## 2. Cách giao việc cho OpenCode

Lưu tài liệu này vào repo thành docs/AUDIT-TASKS.md rồi dùng prompt sau:

```
Đọc docs/AUDIT-TASKS.md. Làm lần lượt theo “Lộ trình sprint” ở cuối tài liệu.
Với mỗi task: (1) đọc Hiện trạng và Việc cần làm, (2) implement, (3) chạy đúng các lệnh ở mục Tự test,
(4) ghi kết quả (pass/fail, tóm tắt output, file đã sửa) vào docs/audit-log.md, (5) commit riêng: feat(Txx): ...
Không bịa dữ liệu (link app, publisher ID, giá, số liệu). Thiếu thông tin của owner thì ghi vào docs/OWNER-TODO.md rồi làm task khác.
Test fail thì sửa code, không sửa test cho dễ qua.
```

### Quy ước chung

- Không phá cam kết privacy: nội dung người dùng nhập, file và tên file không được gửi đi đâu (server, analytics, log). Mọi task thêm network request phải có test chứng minh điều này (mẫu ở T2.1).
- Ngân sách hiệu năng: JS ban đầu mỗi trang ≤ 100 KB gzip; JS của từng tool nạp lazy, ≤ 150 KB gzip, riêng WASM codec chỉ nạp khi người dùng chọn file.
- Tiêu đề, metadata, schema, sitemap, search, đếm số tool đều sinh từ registry (T0.3), không hard-code.
- Mỗi thư viện mới: ghi tên, phiên bản, license vào THIRD\_PARTY\_NOTICES.md. Không dùng GPL/AGPL; LGPL phải hỏi owner.
- Nếu stack khác giả định trong tài liệu (ví dụ không dùng Node), áp dụng tương đương và ghi chú lại.
- Xong mỗi task phải chạy `npm run verify` (T0.2) và không làm xấu điểm Lighthouse baseline.

Ưu tiên: P0 = làm ngay (đang chặn SEO hoặc kiếm tiền), P1 = sau P0, P2 = tối ưu và mở rộng, P3 = tương lai. Kích cỡ: S ≤ 0,5 ngày · M 0,5–2 ngày · L 2–5 ngày.

### Việc chỉ owner làm được

1. Chốt host chuẩn (T1.1) và cấu hình DNS/hosting nếu OpenCode không có quyền.
2. Xác minh Google Search Console và Bing Webmaster, nộp sitemap (T1.2, T2.2).
3. Cung cấp dữ liệu 2 app: tên, mô tả, nền tảng, link store chính thức, screenshot, giá/free tier, cách xử lý dữ liệu (T4.1).
4. Tên đội ngũ thật và email liên hệ hoạt động cho trang About/Contact (hầu hết ad network yêu cầu).
5. Quyết định công cụ analytics (T2.1), đăng ký AdSense hoặc ad network và cung cấp publisher ID (T3.3).
6. Duyệt license các thư viện WASM (F1, F2, N3).

## Phase 0 — Nền móng

### T0.1 Khảo sát repo và ghi tài liệu — P0 · S

**Hiện trạng:** chưa biết framework, hosting, cách deploy.

**Việc cần làm:** đọc repo và tạo docs/SITE-MAP.md gồm: framework và phiên bản; lệnh dev, build, preview; thư mục output; hosting và cách deploy; nơi khai báo tool, guide, category; layout dùng chung (head, header, footer); cách tạo service worker/offline; danh sách toàn bộ route sau build (15 tool, 7 category, 3 guide, /tools, /guides, /apps, /about, /contact, /privacy, /terms, /search…).

**Tiêu chí hoàn thành:** build sạch lỗi; số route trong tài liệu khớp số file HTML trong output.

**Tự test:**

```
npm ci && npm run build
find dist -name '*.html' | sort | wc -l
```

(Thay dist bằng thư mục output thực tế.)

### T0.2 Bộ test và baseline — P0 · M

**Việc cần làm:**

- Cài Playwright với 3 project chromium, firefox, webkit, thêm viewport mobile 390×844, và @axe-core/playwright.
- Cài Lighthouse CI (lighthouserc.json), preset mobile, chạy cho 5 URL: /, /tools, /tools/json-formatter, /tools/image-compressor, /guides/json-formatting-validation.
- Viết scripts/seo-lint.mjs duyệt toàn bộ HTML output, mỗi trang phải: có đúng 1 H1; title ≤ 60 ký tự; description 110–160 ký tự; canonical tuyệt đối đúng host chuẩn; có og:title, og:description, og:image, og:url; không trùng title hoặc description với trang khác; mọi script ld+json parse được; không có link nội bộ trỏ sang host khác host chuẩn; mọi ảnh có alt.
- Cài linkinator (hoặc tương đương) kiểm tra link nội bộ hỏng.
- Script `verify` chạy tuần tự: build → seo-lint → link-check → e2e → axe → Lighthouse CI.
- Chụp baseline trước khi sửa bất cứ thứ gì và lưu báo cáo vào docs/baseline/.

**Tiêu chí hoàn thành:** `npm run verify` chạy được; cố ý xoá canonical ở một trang thì verify fail. Lần chạy đầu sẽ fail ở các lỗi đã nêu trong T1.x, đó là baseline hợp lệ, ghi lại. Ngưỡng mục tiêu sau khi xong P0/P1: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.

### T0.3 Registry dữ liệu dùng chung — P0 · M

**Hiện trạng:** con số “15 tools” xuất hiện trên nhiều trang; danh sách tool, related, category lặp ở nhiều nơi (nhiều khả năng hard-code).

**Việc cần làm:** một nguồn dữ liệu duy nhất cho tool, guide, category, app với các trường: slug, name, category, title, metaDescription, h1, shortDescription, keywords\[\], related\[\], faq\[\], howTo\[\], limits, offlineStatus, reviewedAt (ISO 8601), featured, status (live/draft), relatedApps\[\]. Mọi trang liệt kê, search, sitemap, JSON-LD, breadcrumb, số đếm đều đọc từ đây.

**Tiêu chí hoàn thành:** thêm một tool giả vào registry thì tự xuất hiện ở /tools, category, search, sitemap, số đếm tăng; đặt status = draft thì biến mất khỏi tất cả và không sinh trang.

**Tự test:** viết test tự động thực hiện đúng kịch bản trên rồi hoàn tác; chạy `npm run verify`.

## Phase 1 — SEO kỹ thuật

### T1.1 Chuẩn hoá host và redirect — P0 · S–M

**Hiện trạng (F-01):** trang được phục vụ tại https://www.tinkerfern.work/… nhưng canonical và og:url trên mọi trang trỏ tới https://tinkerfern.work/… (không www), trong khi logo, menu, footer, breadcrumb đều link bằng www. Tín hiệu mâu thuẫn khiến Google có thể chọn host khác ý muốn và làm loãng tín hiệu liên kết. ads.txt cũng được tìm ở root domain nên host chuẩn cần khớp.

**Việc cần làm:**

1. Chốt một host chuẩn. Đề xuất apex https://tinkerfern.work vì canonical đang dùng sẵn; nếu hosting không hỗ trợ apex (cần ALIAS/ANAME/CNAME flattening) thì chọn www và đổi canonical. Chưa rõ thì ghi OWNER-TODO.
2. Một biến SITE\_URL duy nhất trong config; canonical, og:url, sitemap, JSON-LD đều dùng biến này; link nội bộ dùng đường dẫn gốc như /tools, không hard-code host.
3. Cấu hình 301 đúng một hop: host còn lại → host chuẩn (giữ path và query); http → https; chọn một quy ước trailing slash (hiện là không có slash) và 301 biến thể còn lại.

**Tiêu chí hoàn thành:** mọi biến thể URL kết thúc ở một URL duy nhất sau đúng 1 lần 301; HTML output không còn chuỗi host không chuẩn.

**Tự test:**

```
for u in http://tinkerfern.work/tools http://www.tinkerfern.work/tools https://www.tinkerfern.work/tools https://tinkerfern.work/tools/ ; do echo $u; curl -sI -o /dev/null -w '%{http_code} %{redirect_url}\n' $u; done
curl -sI -o /dev/null -w '%{http_code}\n' https://tinkerfern.work/tools
grep -R 'www.tinkerfern.work' dist | wc -l
```

Kỳ vọng: bốn biến thể đầu trả 301 về https://tinkerfern.work/tools, URL chuẩn trả 200, grep = 0 (đổi host nếu chọn www).

### T1.2 robots.txt và sitemap.xml — P0 · S

**Hiện trạng (F-02):** theo owner chưa có sitemap; chưa xác minh robots.txt. Bước 0: chạy curl -sI tới /robots.txt và /sitemap.xml, ghi kết quả vào audit-log.

**Việc cần làm:**

1. robots.txt sinh lúc build, đặt ở root:

```
User-agent: *
Allow: /

Sitemap: https://tinkerfern.work/sitemap.xml
```

Không dùng Disallow cho /search; dùng thẻ noindex (xem T1.6) để crawler còn đọc được chỉ thị.

2. sitemap.xml sinh lúc build từ registry, chỉ gồm URL indexable: trang chủ, /tools, từng category, từng tool, /guides và từng guide, /about, /contact, /privacy, /terms (và /apps khi đã index, xem T1.6). Mỗi URL là canonical tuyệt đối. lastmod lấy từ reviewedAt/dateModified thật của từng trang, không đặt toàn bộ bằng thời điểm build. Bỏ changefreq và priority.
3. Ghi hướng dẫn nộp sitemap vào docs/OWNER-TODO.md (Search Console và Bing Webmaster).

**Tiêu chí hoàn thành:** XML hợp lệ; mỗi URL trong sitemap trả 200, không redirect, không noindex, và canonical của chính nó bằng đúng URL đó; số URL bằng số trang indexable trong registry.

**Tự test:** viết scripts/check-sitemap.mjs đọc sitemap, mở từng URL trên bản preview và assert các điều kiện trên; thêm vào `verify`. Sau deploy:

```
curl -s https://tinkerfern.work/robots.txt
curl -s https://tinkerfern.work/sitemap.xml | head -20
```

### T1.3 Chuẩn hoá title và meta description — P0 · S

**Hiện trạng (F-03):** title trang chủ là “TinkerFern — Simple, Useful Online Tools” (không có từ khoá). Title /tools dài khoảng 75 ký tự, description khoảng 215 ký tự nên bị cắt trên Google. Title JSON formatter khoảng 71 ký tự; image-compressor và qr-generator khoảng 63–64 ký tự; description JSON formatter khoảng 165 ký tự.

**Quy tắc:** title ≤ 60 ký tự, từ khoá chính đứng đầu, hậu tố “| TinkerFern”; description 110–160 ký tự, nêu lợi ích và “no upload”; mỗi trang duy nhất.

**Đề xuất cụ thể (áp dụng làm mẫu, các trang còn lại theo cùng mẫu):**

| Trang | Title | Description |
| --- | --- | --- |
| / | Free Online Tools: JSON, Image, QR & Text \| TinkerFern | Free online tools for JSON, images, QR codes, text and everyday math. Everything runs in your browser — no upload, no account. |
| /tools | All Free Online Tools – Text, Image, Dev \| TinkerFern | Browse {N} free browser tools: JSON formatter, image compressor, QR code generator, Base64, passwords, UUIDs, calculators. No upload needed. |
| /tools/json-formatter | JSON Formatter & Validator – Free, Runs Locally \| TinkerFern | Format, minify and validate JSON in your browser. Get line and column errors, pick 2-space, 4-space or tab indent. No upload. |
| /tools/image-compressor | Image Compressor: Reduce JPG, PNG, WebP Size \| TinkerFern | giữ mô tả hiện tại (khoảng 152 ký tự, đạt) |
| /tools/qr-generator | QR Code Generator – PNG & SVG, No Upload \| TinkerFern | giữ mô tả hiện tại |

**Việc cần làm:** cập nhật registry, để seo-lint (T0.2) chặn vi phạm.

**Tự test:** `npm run seo-lint` không còn lỗi độ dài hay trùng lặp.

### T1.4 Ảnh OG riêng cho từng trang — P1 · M

**Hiện trạng (F-04):** mọi trang dùng https://tinkerfern.work/og-default.png với cùng alt.

**Việc cần làm:** sinh ảnh 1200×630 lúc build cho mỗi tool, guide, category (tên trang, icon nhóm, logo; dùng satori hoặc sharp + template SVG), lưu tại /og/{slug}.png, dưới 200 KB; og:image:alt riêng từng trang; trang không có ảnh riêng thì rơi về og-default.

**Tiêu chí hoàn thành:** không có hai tool nào dùng cùng og:image; ảnh đọc được tên tool ở kích thước thumbnail.

**Tự test:**

```
grep -ho 'og:image\" content=\"[^\"]*' dist/tools/*.html | sort | uniq -c | sort -rn | head
curl -sI https://tinkerfern.work/og/json-formatter.png | grep -i content-type
```

Kỳ vọng: mỗi URL ảnh xuất hiện đúng 1 lần; content-type là image/png.

### T1.5 Dữ liệu có cấu trúc (JSON-LD) — P1 · M

**Hiện trạng:** chưa xác minh được. Bước 0: grep ld+json trong output và ghi lại những gì đang có.

**Việc cần làm (sinh từ registry):**

- Trang chủ: WebSite (name, url, potentialAction SearchAction trỏ /search?q={search\_term\_string}) và Organization (name, url, logo; chỉ thêm sameAs khi có hồ sơ thật).
- Mọi trang con: BreadcrumbList khớp breadcrumb đang hiển thị.
- Trang tool: WebApplication với name, url, description, applicationCategory (UtilitiesApplication, DeveloperApplication hoặc MultimediaApplication), operatingSystem “Any (web browser)”, browserRequirements “Requires JavaScript”, isAccessibleForFree true, offers price 0 USD. Không thêm rating hay review khi chưa có dữ liệu thật.
- FAQPage từ faq\[\]. Lưu ý: từ 2023 Google chỉ hiện FAQ rich result cho một số loại site, nên đây chủ yếu để đồng bộ ngữ nghĩa; vẫn phải khớp nội dung hiển thị.
- Guide: Article với headline, datePublished, dateModified, author (Organization hoặc người thật), image.

**Tiêu chí hoàn thành:** JSON hợp lệ, khớp nội dung hiển thị, không có trường bịa.

**Tự test:** script parse mọi ld+json trong output và kiểm tra bắt buộc theo từng loại trang; thêm vào seo-lint. Owner kiểm lại bằng Rich Results Test và Schema Markup Validator.

### T1.6 Quản lý trang mỏng, 404, search — P0 · S

**Hiện trạng (F-05, F-15):** /apps đang index,follow dù ghi “Verified listings: 0”; /search chưa rõ chỉ thị robots; chưa rõ trang 404.

**Việc cần làm:**

1. /search: meta robots noindex,follow, canonical về /search (bỏ query).
2. /apps: noindex cho tới khi có ít nhất 1 app verified (T4.1), rồi tự bật index và đưa vào sitemap.
3. Trang 404 tuỳ chỉnh trả HTTP 404 thật, noindex, có ô tìm kiếm và link tới /tools.
4. Mọi trang trong sitemap phải index được, mọi trang noindex không nằm trong sitemap.

**Tự test:**

```
curl -s https://tinkerfern.work/search | grep -io '<meta name=robots[^>]*'
curl -sI https://tinkerfern.work/khong-ton-tai | head -1
```

Kỳ vọng: có noindex trên /search; dòng đầu của lệnh thứ hai là HTTP 404.

### T1.7 Favicon, manifest, security headers, cache — P1 · S

**Hiện trạng:** chưa xác minh được.

**Việc cần làm:** kiểm tra và bổ sung favicon.ico, icon.svg, apple-touch-icon 180×180, manifest.webmanifest; html lang=en; header HSTS, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy; CSP để ở chế độ Report-Only trước (sẽ cần whitelist domain ads ở T3.2); cache HTML không lưu lâu, asset có hash cache 1 năm immutable; bật Brotli hoặc gzip. Sau thay đổi phải chạy lại test offline của service worker.

**Tự test:**

```
curl -sI https://tinkerfern.work/ | grep -iE 'strict-transport|x-content-type|referrer-policy|content-encoding|cache-control'
```

Owner kiểm tra thêm bằng securityheaders.com.

### T1.8 Giảm nội dung trùng, tăng liên kết nội bộ — P1 · M

**Hiện trạng (F-07):** khối Privacy trên các trang tool gần như giống hệt nhau; trang JSON formatter có Related tools nhưng không link tới guide JSON dù guide có link tới tool.

**Việc cần làm:**

1. Rút khối Privacy thành 1–2 câu cộng link tới /privacy (component dùng chung). Dồn không gian cho nội dung riêng của từng tool: use cases, ví dụ input và output, lỗi thường gặp, 5 câu FAQ riêng bám theo cách người dùng thực sự hỏi.
2. Mỗi tool có khối “Read the guide” trỏ tới ít nhất 1 guide liên quan; mỗi guide link tới ít nhất 3 tool.
3. Related tools tối thiểu 4, lấy từ related\[\] rồi bổ sung cùng category.
4. Không có trang mồ côi: mỗi URL indexable có ít nhất 3 link nội bộ trỏ tới.

**Tự test:** script đếm inbound link nội bộ cho từng URL trong sitemap và fail nếu có URL dưới 3; kiểm tra bằng tay trang /tools/json-formatter có link tới /guides/json-formatting-validation.

## Phase 2 — Đo lường

### T2.1 Analytics bảo vệ riêng tư và bộ sự kiện — P0 · M

**Hiện trạng (F-08):** không thấy analytics. Không đo được tool nào được dùng, người dùng thoát ở đâu, CTA app có ai bấm không.

**Việc cần làm:**

1. Chọn công cụ (owner quyết): mặc định đề xuất công cụ không cookie như Plausible, Umami hoặc Cloudflare Web Analytics để giữ nhất quán với định vị privacy; GA4 chỉ thêm nếu cần và phải qua consent (T3.1). Search Console dùng song song cho SEO.
2. Viết wrapper track(event, props): bỏ qua khi trình duyệt bật Do Not Track hoặc Global Privacy Control; chỉ cho phép props nằm trong whitelist (tool, category, mode, format, size\_bucket, error\_code, placement, app, platform); chặn mọi key kiểu text, content, filename, value.
3. Bộ sự kiện: tool\_view; tool\_start (lần nhập hoặc chọn file đầu tiên); tool\_success {tool, mode, size\_bucket}; tool\_error {tool, error\_code}; result\_copy và result\_download {tool, format}; related\_click {from, to}; search\_used {result\_count}; app\_cta\_view và app\_cta\_click {tool, app, platform, placement}.

**Tiêu chí hoàn thành:** mỗi sự kiện bắn đúng một lần cho đúng hành động; không có sự kiện nào mang nội dung người dùng.

**Tự test (Playwright):** với mỗi tool, nhập chuỗi đánh dấu SENTINEL\_SECRET\_123 (hoặc chọn file tên SENTINEL\_SECRET\_123.png), thực hiện hành động chính, bắt toàn bộ request bằng page.on('request') và assert: không URL hay body nào chứa chuỗi đó; sự kiện tool\_success bắn đúng 1 lần; request analytics tới đúng một domain đã whitelist. Thêm test bật Global Privacy Control thì không có request analytics.

### T2.2 Xác minh Search Console và Bing — P0 · S

Owner cung cấp token; OpenCode thêm thẻ meta hoặc file xác minh (ưu tiên DNS nếu owner làm được), ghi quy trình nộp sitemap và theo dõi vào docs/OWNER-TODO.md. Theo dõi Coverage sau 7, 14, 28 ngày.

### T2.3 Đo Core Web Vitals thực tế — P2 · S

Dùng thư viện web-vitals gửi LCP, INP, CLS (đã tổng hợp theo loại trang, không kèm nội dung) qua wrapper track. Ngưỡng “tốt” của Google: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Thêm biểu đồ hoặc bảng theo dõi vào docs/.

**Tự test:** mở một trang, kiểm tra request analytics có đủ 3 chỉ số sau khi tương tác và rời trang.

## Phase 3 — Sẵn sàng quảng cáo

### T3.1 Cập nhật copy privacy và consent — P0 (trước khi bật ads) · M

**Hiện trạng (F-08):** site khẳng định “Private by design”, “no analytics payload containing your content”, “not uploaded, logged or stored”. Các câu về nội dung người dùng vẫn đúng khi gắn ads, nhưng ad network đặt cookie và định danh thiết bị, nên mọi câu ngụ ý “không theo dõi” phải sửa, nếu không sẽ sai sự thật và vi phạm chính sách của ad network.

**Việc cần làm:**

1. Viết lại /privacy thành hai phần: (a) nội dung bạn nhập hoặc chọn không rời khỏi trình duyệt; (b) dữ liệu trang như analytics, cookie, quảng cáo và đối tác nào xử lý chúng. Liệt kê cookie thực sự được đặt. Cập nhật footer, trang chủ và khối Privacy ở trang tool cho khớp hai phần trên.
2. Gắn CMP được Google chứng nhận (Google Funding Choices trong AdSense hoặc CMP bên thứ ba) cho người dùng EEA/UK/Thụy Sĩ; bật Consent Mode v2 với mặc định denied cho ad\_storage, ad\_user\_data, ad\_personalization, analytics\_storage khi chưa có consent.
3. Thêm nút “Privacy and cookie settings” ở footer cạnh “Clear local preferences” để mở lại hộp thoại.
4. Không nạp script quảng cáo trước khi có consent ở vùng yêu cầu.

**Tiêu chí hoàn thành:** nội dung /privacy khớp thực tế; không còn câu khẳng định “không có tracking” chung chung; script ads không nạp khi consent = denied.

**Tự test:** Playwright với cờ ?consent=denied (chỉ bật ở dev/preview): bắt request và assert không có request tới googlesyndication.com, doubleclick.net, googleadservices.com; chọn Accept thì các request đó mới xuất hiện. Rà soát các câu cần sửa:

```
grep -ril 'no tracking' dist
grep -ril 'no analytics' dist
```

### T3.2 Component AdSlot — P0 · M

**Việc cần làm:**

- Component AdSlot(id, preset, lazy). Preset: leaderboard 728×90, rectangle 300×250 hoặc 336×280, mobile 320×100. Vùng giữ chỗ có min-height đúng kích thước để CLS gần 0; nhãn “Advertisement” nhỏ phía trên.
- Cờ môi trường ADS\_ENABLED và ADS\_CLIENT. Khi tắt: không render, không chiếm chỗ.
- Nạp script quảng cáo async, sau tương tác đầu tiên hoặc sau 3 giây (requestIdleCallback), không chặn LCP. Slot chỉ nạp khi gần vào viewport (IntersectionObserver, rootMargin 300px) và đã có consent.
- Vị trí v1, tối đa 3 slot mỗi trang: (a) dưới khu công cụ và kết quả; (b) giữa phần How it works và FAQ; (c) cột phải sticky trên màn hình từ 1100px; (d) cuối bài guide.
- Quy tắc cứng: không đặt slot sát dropzone hoặc nút Format/Compress/Download/Copy (cách ≥ 120px, tránh click nhầm theo chính sách ad network); không popup, interstitial hay sticky che nội dung; màn hình đầu tiên luôn là công cụ; slot không bao giờ đẩy công cụ xuống dưới.
- Cập nhật CSP (T1.7) cho phép đúng các domain ads cần thiết.

**Tiêu chí hoàn thành:** CLS ≤ 0,05 khi có slot (dùng placeholder khi ads chưa trả nội dung); Lighthouse Performance không giảm quá 5 điểm so với baseline.

**Tự test (Playwright):** viewport 390×844 và 1440×900 với ?debugAds=1 hiển thị placeholder; assert (1) nút hành động chính nằm trong màn hình đầu tiên, (2) khoảng cách boundingBox giữa mọi slot và nút chính ≥ 120px, (3) số slot ≤ 3, (4) không có slot nào khi ADS\_ENABLED = false.

### T3.3 ads.txt — P1 · S

Tạo /ads.txt ở root của host chuẩn (sau T1.1). Dòng của AdSense có dạng: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0. Publisher ID do owner cung cấp; OpenCode dùng placeholder pub-REPLACE\_ME và làm build fail nếu ADS\_ENABLED = true mà file còn placeholder.

**Tự test:**

```
curl -sI https://tinkerfern.work/ads.txt | grep -iE '^(HTTP|content-type)'
```

Kỳ vọng: 200 và text/plain.

### T3.4 Ngưỡng chất lượng trước khi nộp ad network — P1 · nội dung

Không ai bảo đảm được việc duyệt, nhưng nguyên nhân bị từ chối phổ biến là nội dung mỏng, trang trống hoặc thiếu thông tin định danh. Checklist trước khi nộp:

- ≥ 30 trang tool có nội dung riêng và ≥ 15 guide (xem C1 và các tool N-series).
- About có tên đội ngũ hoặc người thật; Contact có email hoạt động; Privacy và Terms đầy đủ.
- Không có trang rỗng hoặc “coming soon” đang bị index (xem /apps ở T1.6).
- Điều hướng rõ, không có lỗi 404 nội bộ, site chạy ổn định, đã có lượt truy cập tự nhiên trong Search Console.
- Ad network cao cấp thường đòi ngưỡng traffic; bắt đầu với AdSense, đánh giá lại khi có dữ liệu.

OpenCode tạo scripts/ads-readiness.mjs đếm các mục kiểm tự động được (số tool live, số guide, số trang noindex, link hỏng, About/Contact có nội dung) và ghi kết quả vào docs/ADS-READINESS.md.

## Phase 4 — Funnel sang app

### T4.1 Mô hình dữ liệu app và trang chi tiết — P0 (khi owner có dữ liệu) · M

**Hiện trạng (F-05):** /apps nói “preparing 2 listings”, “Verified listings: 0”, không có link tải, ảnh hay tên app. Trang vẫn index và nằm trên menu, vừa mỏng vừa làm lộ việc funnel chưa chạy.

**Owner cung cấp cho mỗi app:** slug, tên, tagline, mô tả, nền tảng (windows/macos/linux/android/ios), URL cửa hàng hoặc trang tải chính thức, phiên bản, giá hoặc free tier, cách xử lý dữ liệu (cục bộ hay upload), 3–6 screenshot kèm alt, icon, danh sách tính năng, tool web liên quan.

**Việc cần làm:**

1. Tạo dữ liệu app (trong registry hoặc src/data/apps.json) theo schema trên cộng cờ verified. Build fail nếu verified = true mà thiếu trường bắt buộc hoặc URL tải không phải https.
2. Trang /apps/{slug}: H1, mô tả, nút tải theo nền tảng, screenshot, “Try the web version first” trỏ tool liên quan, FAQ, canonical, OG, JSON-LD SoftwareApplication (name, applicationCategory, operatingSystem, offers, downloadUrl hoặc installUrl nếu có).
3. /apps hiển thị lưới app và lọc theo nền tảng. Khi chưa có app verified: giữ noindex (T1.6) và ẩn “Apps” khỏi menu header, vẫn truy cập được bằng URL.
4. Không bịa nội dung: trường thiếu thì ghi OWNER-TODO.md, không điền giá trị giả.

**Tiêu chí hoàn thành:** với 1 app mẫu trong dữ liệu test (đánh dấu rõ là fixture, không đưa vào production), trang /apps/{slug} được sinh, có trong sitemap, JSON-LD hợp lệ. Với dữ liệu production rỗng, /apps là noindex và không có trong menu.

**Tự test:** unit test schema (thiếu trường thì build fail); chạy `npm run verify`.

### T4.2 CTA app theo ngữ cảnh — P0 · M

Đây là cơ chế chuyển đổi chính của site.

**Thành phần và vị trí:**

- AppCtaInline: hiện sau khi tool\_success, ngay dưới nút Copy/Download, một dòng giải thích và một nút, ví dụ “Need batch processing? Get {App} for Windows/macOS/Android”. Không hiện trước khi người dùng làm xong việc.
- AppCtaCard: khối nhỏ ở cột phải trên desktop hoặc cuối trang, không sticky che nội dung.
- Kích hoạt nâng cao (tool ảnh, PDF): khi chọn nhiều hơn 1 file, file lớn hơn 10 MB, hoặc chạy tool từ lần thứ 3 trong phiên (đếm bằng sessionStorage) thì CTA nổi bật hơn. Người dùng bấm đóng thì 14 ngày không hiện lại.
- Chỉ render khi tool có relatedApps\[\] chứa app verified.

**Nhận diện nền tảng:** ưu tiên navigator.userAgentData.platform, dự phòng userAgent. Android → Google Play; Windows, macOS, Linux → bản desktop tương ứng; iOS hoặc nền tảng không có app → ẩn CTA (không gợi ý thứ không dùng được).

**Link:** URL cửa hàng cộng tham số theo dõi: utm\_source=tinkerfern, utm\_medium=web\_tool, utm\_campaign={tool\_slug}, utm\_content={placement}. Với Google Play dùng tham số referrer chứa các UTM đã mã hoá. Link có rel=noopener.

**Đo lường:** app\_cta\_view khi hiển thị ≥ 50% trong ≥ 1 giây; app\_cta\_click khi bấm (props theo T2.1).

**Tính trung thực:** có nút đóng; không modal chặn; không cảnh báo giả; giữ câu “web tools stay free”; chỉ nêu tính năng app có thật theo dữ liệu T4.1.

**Tiêu chí và test (Playwright):**

- Hoàn thành tool có app → CTA hiện trong ≤ 300 ms; tool không có app → không CTA.
- Giả UA Android → link Google Play; giả UA Windows → link desktop; giả iPhone → không CTA.
- Bấm đóng, tải lại vẫn ẩn; tua đồng hồ 15 ngày (page.clock) thì hiện lại.
- Click CTA gửi đúng một sự kiện app\_cta\_click và URL đích có đủ UTM.
- Chọn 3 file ảnh (fixture) → CTA ở dạng nổi bật.

### T4.3 Điểm chạm phụ trên trang chủ và điều hướng — P1 · S

Khi có ≥ 1 app verified: thêm mục “Apps for deeper workflows” ở trang chủ (tối đa 2 thẻ), hiện lại “Apps” trên menu, thêm link ở footer. Tự test: bật/tắt dữ liệu mẫu để xác nhận các điểm chạm xuất hiện và biến mất đúng.

### T4.4 PWA để giữ người dùng trong lúc chờ app — P2 · M

Hoàn thiện manifest và service worker (site đã tuyên bố chạy offline sau khi cache); nút “Install” theo sự kiện beforeinstallprompt, chỉ hiện sau tool\_success và không tự bật popup. Đo pwa\_install\_prompt và pwa\_installed. Tự test: Lighthouse mục installable; Playwright mô phỏng offline sau lần tải đầu và xác nhận 3 tool chính vẫn chạy.

## Phase 5 — UI/UX

### T5.0 Baseline trực quan — P0 · S

Tôi chưa nhìn được giao diện thật. Việc đầu tiên: Playwright chụp full-page screenshot mọi route chính ở viewport 390, 768, 1440 (sáng và tối nếu có chế độ tối), lưu docs/baseline/screens/. Owner hoặc người review xem để xác nhận hay bác bỏ các giả định ở T5.1–T5.6, rồi OpenCode chỉnh theo. Tự test: số file ảnh = số route × số viewport.

### T5.1 Trang chủ — P1 · M

**Hiện trạng (F-13):** H1 “Simple, useful online tools.” đúng giọng thương hiệu nhưng không có từ khoá; “Popular tools” chỉ có 8/15 tool và không có tool ảnh dù nhóm ảnh thường có nhu cầu lớn; chip “Popular” trong hero lặp danh sách bên dưới; chưa có khối app.

**Việc cần làm:**

1. Giữ H1, thêm dòng phụ chứa từ khoá: “Free online tools for JSON, images, QR codes, text and calculations, all processed in your browser.”
2. Popular tools = 12 tool lấy từ cờ featured trong registry, gồm ít nhất 2 tool ảnh và 1 calculator; chip hero đổi thành “Quick start” với 4 mục khác danh sách bên dưới hoặc bỏ.
3. Thêm khối “Use cases” 3 cột (Developers, Designers, Everyday tasks), mỗi cột 4 link.
4. Giữ phần Guides; thêm khối Apps có điều kiện (T4.3).

**Tiêu chí hoàn thành:** trang chủ có ≥ 12 link tool, ≥ 2 tool ảnh, đúng 1 H1; LCP ≤ 2,5 s trên Lighthouse mobile. **Tự test:** seo-lint, Playwright đếm link, Lighthouse CI.

### T5.2 Bố cục trang tool — P0 · M

**Hiện trạng (F-12):** huy hiệu “Local processing” xuất hiện 2 lần (dưới mô tả và trong khung công cụ); chưa thấy trạng thái kết quả rõ (rỗng, đang chạy, thành công, lỗi) hay bước tiếp theo sau khi xong.

**Việc cần làm:**

1. Phần đầu màn hình: H1, một dòng mô tả ≤ 25 từ, rồi khung công cụ; bỏ huy hiệu trùng, giữ một.
2. Bốn trạng thái chuẩn: rỗng (ví dụ mẫu và nút “Load sample”), đang xử lý (progress, nút huỷ), thành công (kết quả, thống kê, Copy/Download), lỗi (nguyên nhân bằng ngôn ngữ thường và cách sửa, giữ nguyên dữ liệu nhập). Vùng kết quả có aria-live=polite; khi lỗi, focus chuyển tới thông báo.
3. Khối “Next steps” sau thành công: 2 tool liên quan (mang kết quả sang nếu có, xem F6), App CTA (T4.2), link guide.
4. Mobile: thanh hành động dính đáy (nút chính và Reset), không che nội dung và không trùng ad slot.
5. Phím tắt Ctrl/Cmd+Enter chạy hành động chính, có gợi ý cạnh nút.
6. Nhớ lựa chọn gần nhất (indent, quality, size…) bằng localStorage; “Clear local preferences” xoá được hết.

**Tiêu chí và test (Playwright):** mỗi tool có đủ 4 trạng thái (kiểm bằng thuộc tính data-state trên khung công cụ); lỗi chuyển focus đúng; Ctrl+Enter chạy tool; đặt tuỳ chọn rồi tải lại thì tuỳ chọn còn; bấm Clear thì mất; axe không lỗi.

### T5.3 Mobile và cảm ứng — P1 · S

Mục tiêu chạm ≥ 44×44 px; dropzone có nút chọn file lớn; hỗ trợ dán ảnh từ clipboard (Ctrl/Cmd+V) cho tool ảnh; không cuộn ngang ở 320px; textarea không bị iOS tự zoom (font-size ≥ 16px). **Test:** Playwright viewport 320×568 và 390×844, assert scrollWidth = clientWidth và kích thước các nút chính.

### T5.4 Accessibility — P0 · M

Axe 0 lỗi serious/critical trên mọi route; tương phản chữ ≥ 4,5:1 (đặc biệt chữ phụ, nhãn “Offline verified”, placeholder); focus-visible rõ; dropzone thao tác được bằng bàn phím (Enter/Space); thanh trượt Quality có aria-valuetext kiểu “80 percent”; mọi input có label; tôn trọng prefers-reduced-motion; thứ tự Tab hợp lý. **Test:** @axe-core/playwright cho mọi route và test Tab-through trên 3 tool chính.

### T5.5 Tìm kiếm — P1 · S

/search: debounce 150 ms, làm nổi từ khớp, khớp theo keywords\[\] trong registry (ví dụ “jpg” ra Image Compressor và Converter, “base 64” ra Base64), điều hướng bằng ↑ ↓ Enter, Esc để đóng. Trạng thái rỗng gợi ý tool phổ biến và có link “Request a tool” (mailto hoặc form) để thu nhu cầu thật cho backlog. Giữ noindex (T1.6). **Test:** gõ compress, qr, uuid, json, base 64 và assert kết quả đầu; truy vấn không có kết quả (ví dụ pdf, khi chưa có tool) hiện trạng thái rỗng kèm link đề xuất.

### T5.6 Chế độ tối — P2 · S

Kiểm tra đã có chưa. Nếu chưa: tôn trọng prefers-color-scheme, thêm nút chuyển, lưu bằng localStorage, đảm bảo khối ads và CTA hiển thị tốt ở cả hai chế độ, không nhấp nháy khi tải (đặt class bằng script inline ở head).

## Phase 6 — Nâng cấp chức năng hiện có

### F1 Image Compressor — P0 · L

**Hiện trạng (F-09):** 1 file mỗi lần, tối đa 20 MiB, JPG/PNG/WebP, nén bằng canvas nên PNG thường to hơn (trang tự thừa nhận), không AVIF, không HEIC, không batch/ZIP, không nén theo dung lượng mục tiêu. Đây là kiểu công cụ cạnh tranh rất cao, chất lượng nén quyết định người dùng quay lại hay sang đối thủ.

**Đặc tả:**

- Đầu vào: nhiều file (≤ 20 file, mỗi file ≤ 25 MiB, tổng ≤ 150 MiB), kéo thả, dán, chọn file. Từ chối file không phải ảnh bằng kiểm tra magic bytes.
- Định dạng đầu ra: Giữ nguyên (mặc định), JPEG, WebP, AVIF (nếu codec chạy được), PNG.
- Engine: codec WASM chạy trong Web Worker; ứng cử viên là các gói @jsquash/\* (đóng gói codec của Squoosh: mozjpeg, oxipng, libwebp, libavif). OpenCode phải kiểm license từng gói và ghi vào THIRD\_PARTY\_NOTICES.md; có phương án dự phòng canvas nếu WASM lỗi. Nạp codec lazy khi người dùng chọn file.
- Điều khiển: Quality cho JPEG/WebP/AVIF (mặc định 78). PNG: “Lossless” hoặc “Smaller” (giảm bảng màu). “Target size” (KB/MB): tìm quality bằng tìm kiếm nhị phân ≤ 8 vòng, báo rõ nếu không đạt. Resize tuỳ chọn (cạnh dài tối đa). Luôn xoá metadata (ghi rõ trong giao diện). Khi chuyển ảnh trong suốt sang JPEG phải chọn màu nền.
- Quy tắc kết quả: nếu file đầu ra ≥ file gốc thì giữ file gốc và gắn nhãn “Already optimized” (tiếp nối logic trung thực hiện có).
- Giao diện: danh sách file có thumbnail, trạng thái, dung lượng trước/sau, % giảm, tải từng file, “Download all (ZIP)” (fflate hoặc client-zip), so sánh trước/sau bằng thanh kéo cho file đang chọn.
- Hiệu năng: worker pool = min(4, hardwareConcurrency − 1); có progress và nút huỷ; không có long task > 200 ms trên main thread khi nén; gọi URL.revokeObjectURL sau khi dùng; ảnh > 40 megapixel hiện cảnh báo.
- Riêng tư: sau khi trang và codec đã tải, không có request mạng nào (có test). Cập nhật nhãn Offline theo thực tế.
- Analytics: theo T2.1, dùng size\_bucket thay cho dung lượng chính xác.

**Tiêu chí và test (fixtures trong tests/fixtures/images/):**

- JPEG ảnh chụp 5 MB ở quality 75 giảm ≥ 40%.
- PNG ảnh chụp màn hình ở “Smaller” giảm ≥ 30%; PNG đã tối ưu trả “Already optimized”.
- Target 200 KB cho ảnh 3 MB đạt trong khoảng 180–200 KB.
- Batch 5 file → ZIP có đúng 5 file, tên không trùng.
- Ảnh 1×1 px, ảnh trong suốt, ảnh có EXIF xoay đều cho kết quả đúng chiều.
- File .jpg giả (nội dung là text) bị từ chối kèm thông báo rõ.
- Không có request mạng ngoài asset tĩnh cùng origin (page.on('request')).
- PerformanceObserver không ghi long task > 200 ms khi nén ảnh 12 MP.

Các ngưỡng % giảm là mục tiêu tham khảo. Nếu không đạt, OpenCode báo số đo thực và đề xuất, không tự hạ ngưỡng một cách im lặng.

### F2 Image Resizer và Image Converter — P1 · M

Thêm đầu vào HEIC/HEIF (dùng chung module với N3), đầu ra AVIF, batch và ZIP (dùng lại module của F1), preset kích thước mạng xã hội (1080×1080, 1200×630, 1920×1080, 1080×1920), chế độ theo %, khoá tỉ lệ, hiển thị kích thước đầu ra trước khi chạy. Tôi chưa test được hai tool này, nên bắt đầu bằng T9.1 để có danh sách lỗi thật.

**Tự test:** fixture 4000×3000 → preset 1080×1080 chế độ contain và cover cho đúng kích thước; đổi định dạng giữ đúng số pixel; magic bytes của output đúng định dạng.

### F3 JSON Formatter — P1 · M

**Hiện trạng (F-11):** giới hạn 1 MiB (cảnh báo từ 256 KiB), chỉ có Format/Minify/Validate, không sort keys, không tree view, không nhảy tới dòng lỗi.

**Đặc tả:**

- Chuyển parse và format sang Web Worker; nâng giới hạn lên 10 MiB, cảnh báo từ 2 MiB; giao diện không đứng khi xử lý.
- Trình soạn thảo có số dòng và tô màu cú pháp (CodeMirror 6, nạp lazy, tính vào ngân sách JS). Khi lỗi: tô dòng/cột và nút “Jump to error”.
- “Sort keys” là tuỳ chọn riêng (tăng dần hoặc giảm dần, đệ quy), mặc định tắt vì trang đang cam kết không đổi thứ tự khoá; khi bật phải ghi rõ trên kết quả.
- Chế độ “Tree”: mở/đóng nút, copy đường dẫn (ví dụ $.users\[0\].name), hiển thị kiểu dữ liệu.
- “Suggest fix” chỉ cho hai lỗi phổ biến (dấu phẩy thừa, chú thích): hiện diff để người dùng chấp nhận, không tự sửa.
- Giữ nguyên các cam kết cũ: strict JSON, khoá trùng thì giá trị cuối thắng.

**Test:** input lỗi dấu phẩy thừa báo lỗi có dòng/cột và giữ nguyên input; “Jump to error” đặt con trỏ đúng; sort keys biến {"b":1,"a":{"d":1,"c":2}} thành {"a":{"c":2,"d":1},"b":1}; copy path ở tree đúng; file 8 MiB xử lý xong mà không có long task > 200 ms trên main thread; không có request mạng.

### F4 Tách Text Toolkit thành các trang theo ý định — P1 · M

**Hiện trạng (F-10):** Text Toolkit gộp đổi hoa/thường, dọn dẹp, sắp xếp, đếm. Người dùng tìm theo ý định cụ thể (word counter, case converter, remove duplicate lines, sort lines) nên một trang gộp rất khó xếp hạng cho từng cụm.

**Việc cần làm:** giữ engine hiện tại, tạo trang riêng dùng chung module, mỗi trang có title, H1, description, FAQ, ví dụ riêng và preset sẵn: word-counter (xem N1), case-converter, remove-duplicate-lines, sort-lines, remove-extra-spaces. /tools/text-toolkit còn là trang tổng hợp link tới các trang con. Canonical tự trỏ chính nó; nội dung mỗi trang ≥ 300 từ khác nhau, không copy chéo.

**Test:** seo-lint không có title/description trùng; mỗi trang mở đúng preset; chạy lại bộ test chức năng hiện có của Text Toolkit trên từng trang con; sitemap có đủ trang mới.

### F5 Các calculator (Percentage, Date, Unit) — P2 · S

Chưa test được trực tiếp nên thực hiện bộ test ở T9.1 rồi sửa theo kết quả. Bổ sung hiển thị công thức đang dùng, ví dụ nhập mẫu, nút copy kết quả, làm tròn chọn được.

### F6 Chuyển kết quả giữa các tool (handoff) — P2 · M

Mục đích: tăng số trang mỗi phiên (tốt cho cả quảng cáo lẫn giữ chân) mà vẫn giữ cam kết không upload.

**Đặc tả:**

- Registry khai báo mỗi tool nhận (accepts) và tạo ra (produces) loại dữ liệu: image, text, json. Nút “Continue in…” chỉ hiện cho các cặp tương thích (ví dụ Compressor → Resizer → Converter; JSON Formatter → Base64; Text tools → Text Diff).
- Cơ chế: lưu Blob hoặc text vào IndexedDB với khoá ngẫu nhiên, hết hạn sau 10 phút, đọc một lần rồi xoá. Điều hướng tới tool đích kèm hash chỉ chứa khoá ngẫu nhiên, tuyệt đối không đưa nội dung vào URL.
- Tool đích tải dữ liệu, hiện banner “Loaded from {Tool}” với nút “Remove”. Giới hạn 50 MiB.
- Không gửi nội dung vào analytics; chỉ sự kiện handoff {from, to}.

**Test (Playwright):** nén một ảnh rồi “Continue in Resizer”: ảnh nhận được trùng hash với ảnh vừa nén; mở lại cùng URL lần hai thì rỗng; tua đồng hồ 11 phút thì rỗng; URL không chứa nội dung; không có request mạng mang dữ liệu.

## Phase 7 — Tool mới

### N0 Xác nhận ưu tiên bằng dữ liệu — P0 · S (owner và OpenCode)

Trước khi build các tool N-series, lấy từ Search Console (khi đã có dữ liệu) và công cụ từ khoá (Google Keyword Planner hoặc tương đương) lượng tìm kiếm cho từ khoá chính của từng tool trong bảng backlog, ghi vào docs/keyword-research.csv với cột: tool, keyword chính, volume mỗi tháng, độ khó nếu có, nguồn, ngày. Nếu dữ liệu khác thứ tự đề xuất thì đổi thứ tự. Không dùng số liệu tự bịa.

Tiêu chí chọn tool trong tài liệu này: (a) chạy hoàn toàn trên trình duyệt; (b) ý định tìm kiếm rõ; (c) có móc sang app (batch, file lớn); (d) có thể làm tốt hơn mức trung bình. Các từ khoá đầu ngành như JSON formatter hay image compressor rất cạnh tranh, nên một domain mới nên kết hợp tool đầu ngành với nhiều tool ý định hẹp.

### Mẫu đặc tả tool (dùng cho mọi tool mới)

Mỗi tool phải có đủ: slug và route; SEO (title ≤ 60 ký tự, H1, description 110–160, 5 FAQ riêng, ≥ 400 từ nội dung riêng gồm use cases, ví dụ input/output, lỗi thường gặp); input; tuỳ chọn; quy tắc xử lý; output; giới hạn và hành vi khi vượt; trường hợp biên; thông báo lỗi; sự kiện analytics (T2.1); khai báo registry (related, relatedApps, guide); bộ test với dữ liệu vào/ra cụ thể.

**Definition of Done chung cho mọi tool mới:**

1. Có trong registry, /tools, category, search, sitemap, breadcrumb, JSON-LD WebApplication.
2. Đủ 4 trạng thái UI (T5.2), axe 0 lỗi, dùng được ở mobile 390px.
3. Test đơn vị cho lõi xử lý và Playwright cho luồng chính đều qua.
4. Không có request mạng liên quan tới nội dung người dùng (test sentinel của T2.1).
5. seo-lint qua; Lighthouse của trang đạt ngưỡng T0.2.
6. Link tới ≥ 1 guide (hoặc guide đã lên kế hoạch ở C1) và có ≥ 4 related tools.
7. Kết quả ghi vào docs/audit-log.md.

### N1 Word Counter và Character Counter — P0 · S–M

**Route:** /tools/word-counter (là một trang con của F4). **Title đề xuất:** Word Counter & Character Counter – Free, Local | TinkerFern.

**Input:** textarea (≤ 1 MiB), dán, nhập hoặc tải file .txt; đếm trực tiếp, debounce 100 ms.

**Chỉ số:** ký tự (có và không có khoảng trắng), từ, câu, đoạn, dòng, thời gian đọc (225 từ/phút), thời gian nói (130 từ/phút), từ dài nhất, độ dài từ trung bình, top 10 từ khoá (bỏ stop words tiếng Anh, có thể tắt).

**Giới hạn có sẵn:** X/Twitter 280, SMS 160, meta title 60, meta description 160 và ô tuỳ chỉnh; thanh tiến độ đổi màu khi vượt.

**Quy tắc đếm:** ký tự đếm theo grapheme bằng Intl.Segmenter (emoji = 1); từ đếm bằng Intl.Segmenter granularity word với isWordLike, dự phòng bằng regex; chuẩn hoá NFC trước khi đếm; “don't” là 1 từ; một URL là 1 từ; câu tách bằng Intl.Segmenter granularity sentence.

**Test:**

| Input | Kỳ vọng |
| --- | --- |
| chuỗi rỗng | mọi chỉ số = 0 |
| Hello world | 2 từ, 11 ký tự, 10 ký tự không tính khoảng trắng |
| a, một dòng trống, b | 2 đoạn, 3 dòng, 2 từ |
| Hi. Bye! | 2 câu |
| don't stop | 2 từ |
| 👍🏽 | 1 ký tự |
| Xin chào thế giới | 4 từ |
| văn bản 1 MiB | hoàn tất trong dưới 300 ms |

### N3 HEIC to JPG — P1 · M

**Route:** /tools/heic-to-jpg. **Lý do:** ảnh từ iPhone rất phổ biến, Chrome và nhiều ứng dụng không mở được HEIC, và chuyển hàng loạt là móc tự nhiên sang app.

**Input:** .heic/.heif, tối đa 30 file, mỗi file ≤ 50 MiB. Nhận diện bằng magic bytes (hộp ftyp với brand heic, heix, mif1, msf1), không dựa vào đuôi file.

**Tuỳ chọn:** định dạng đầu ra JPG (mặc định), PNG, WebP; Quality 90 cho JPG/WebP; luôn xoá metadata (ghi rõ trên giao diện, nhấn mạnh GPS bị loại bỏ).

**Xử lý:** giải mã bằng WASM trong Web Worker để hành vi giống nhau trên mọi trình duyệt; áp dụng EXIF orientation để ảnh đúng chiều; HEIC nhiều khung (burst, live photo) chỉ lấy ảnh chính và báo rõ. Kiểm license thư viện giải mã trước khi dùng (libheif là LGPL, phải hỏi owner; dùng phương án khác nếu cần).

**Output:** tải từng file hoặc ZIP (dùng module ZIP của F1). Tên file = tên gốc đổi đuôi, tránh trùng.

**Giới hạn và lỗi:** file đuôi .heic nhưng không phải HEIC → “This file is not a valid HEIC image”; file hỏng → báo tên file lỗi và tiếp tục các file khác; quá giới hạn → từ chối kèm số liệu.

**Móc app:** khi > 5 file hoặc tổng > 100 MiB hiện AppCtaInline (T4.2).

**Test:** fixture tests/fixtures/heic/sample.heic (owner cấp hoặc tạo bằng heif-enc/ImageMagick từ ảnh 1200×800) và bản có EXIF orientation=6. Assert: output JPG bắt đầu bằng FFD8FF; kích thước pixel đúng sau khi xoay; file giả .heic bị từ chối; 30 file chạy tuần tự không treo giao diện; ZIP đủ file; không có request mạng.

### N4 JPG to PDF và Merge PDF — P1 · M–L

Thư viện đề xuất: pdf-lib (MIT), chạy trong Web Worker khi file lớn. Hai route: /tools/jpg-to-pdf và /tools/merge-pdf.

**Images → PDF:**

- Input: JPG, PNG, WebP (WebP chuyển qua canvas), tối đa 50 ảnh, tổng ≤ 150 MiB.
- Sắp xếp: kéo thả và nút Lên/Xuống cho bàn phím; xoay 90° từng ảnh; xoá ảnh.
- Tuỳ chọn: khổ giấy A4, Letter hoặc “Fit to image”; hướng tự động, dọc, ngang; lề không, nhỏ, lớn; cách đặt ảnh contain (mặc định) hoặc cover; chất lượng JPEG nhúng (nén lại để giảm dung lượng).
- Output: một file PDF, tên tuỳ chỉnh.

**Merge PDF:**

- Input: tối đa 20 file PDF, tổng ≤ 100 MiB. Hiện số trang và dung lượng từng file, sắp xếp được.
- PDF có mật khẩu → báo “Password-protected PDFs are not supported”; file hỏng → báo rõ file nào.
- Output: một PDF gộp theo đúng thứ tự.
- Phiên bản sau: Split PDF, Rotate PDF (cùng thư viện).

**Móc app:** gộp nhiều file lớn, nén PDF, OCR là việc để dành cho app (chỉ nêu khi app có tính năng thật).

**Test:** 3 ảnh → PDF 3 trang (đọc lại bằng pdf-lib getPageCount); trang A4 có kích thước 595,28×841,89 pt; merge PDF 2 trang với PDF 3 trang → 5 trang đúng thứ tự (kiểm tra bằng nội dung hoặc kích thước trang khác nhau); PDF mật khẩu và PDF hỏng báo lỗi đúng; đổi thứ tự bằng bàn phím hoạt động; không có request mạng.

### N5 JSON ↔ CSV — P1 · M

**Route:** /tools/json-to-csv và /tools/csv-to-json (dùng chung lõi). Thư viện CSV đề xuất: Papa Parse (MIT), chạy trong Worker. Giới hạn 5 MiB.

**JSON → CSV:**

- Input là mảng object (một object đơn lẻ thì bọc thành mảng một phần tử).
- Header là hợp các khoá, theo thứ tự xuất hiện đầu tiên. Object lồng nhau: làm phẳng bằng dấu chấm (a.b) với tuỳ chọn độ sâu; mảng: nối bằng dấu ; hoặc giữ dạng chuỗi JSON (tuỳ chọn).
- Dấu phân cách: dấu phẩy, chấm phẩy, tab, dấu gạch đứng. Xuống dòng: LF hoặc CRLF. Tuỳ chọn BOM UTF-8 cho Excel.
- Quy tắc ngoặc kép theo RFC 4180: bọc ngoặc kép khi ô có dấu phân cách, ngoặc kép hoặc xuống dòng; nhân đôi ngoặc kép bên trong.
- Tuỳ chọn “Protect against spreadsheet formulas”: thêm dấu nháy đơn đầu ô bắt đầu bằng =, +, -, @ (mặc định tắt, có gợi ý giải thích).

**CSV → JSON:**

- Tự nhận dấu phân cách (có thể ghi đè), hàng đầu là header (bật/tắt), cắt khoảng trắng (tuỳ chọn).
- Suy luận kiểu (số, boolean, null) mặc định tắt, mọi giá trị là chuỗi; khi bật phải hiện rõ.
- Output: mảng object hoặc mảng mảng; pretty hoặc minify; copy và tải .json.

**Test:**

- JSON \[{"a":1,"b":"x,y"},{"a":2,"c":true}\] → header a,b,c; dòng 1 là 1,"x,y", (ô c rỗng); dòng 2 là 2,,true.
- Round-trip: JSON → CSV → JSON trả lại dữ liệu tương đương khi bật suy luận kiểu.
- CSV có ô nhiều dòng trong ngoặc kép được giữ nguyên xuống dòng.
- CSV dùng dấu chấm phẩy được nhận đúng.
- Input rỗng hoặc JSON không hợp lệ báo lỗi có vị trí; file 5 MiB không có long task > 200 ms trên main thread.

### N6 URL Encoder và Decoder — P2 · S

**Route:** /tools/url-encoder-decoder. Hai chế độ encode: component (encodeURIComponent) và full URL (encodeURI), thêm tuỳ chọn dạng form (khoảng trắng thành +). Decode báo lỗi rõ khi chuỗi % không hợp lệ. Có bảng phân tích URL thành scheme, host, path, query (sửa được từng tham số). **Test:** “a b&c=d/é” ở chế độ component → a%20b%26c%3Dd%2F%C3%A9 và decode ngược lại đúng; “%E0%A4%A” báo lỗi malformed; query ?x=1&x=2 hiển thị cả hai tham số trùng tên.

### N7 Unix Timestamp Converter — P1 · S–M

**Route:** /tools/unix-timestamp-converter.

- Hiển thị epoch hiện tại (giây và mili giây) cập nhật mỗi giây, có nút copy.
- Chuyển epoch → ngày giờ: tự nhận đơn vị theo số chữ số (10 → giây, 13 → mili giây, 16 → micro giây, 19 → nano giây), cho phép ghi đè. Output: UTC theo ISO 8601, giờ địa phương của trình duyệt, múi giờ IANA chọn được (Intl.supportedValuesOf), thời gian tương đối, thứ trong tuần, ngày trong năm, tuần ISO.
- Chiều ngược lại: ô ngày giờ và múi giờ → epoch giây và mili giây.
- Biên: số âm (trước 1970), năm > 9999 báo lỗi, giá trị không phải số báo lỗi.

**Test:** 0 → 1970-01-01T00:00:00Z; 1700000000 → 2023-11-14T22:13:20Z; 1700000000000 (mili giây) cho cùng kết quả; 2147483647 → 2038-01-19T03:14:07Z; -1 → 1969-12-31T23:59:59Z; 1700000000 ở múi giờ Asia/Ho\_Chi\_Minh → 2023-11-15 05:13:20 (+07:00); chiều ngược lại của 2023-11-14T22:13:20Z → 1700000000.

### N8 JWT Decoder — P1 · M

**Route:** /tools/jwt-decoder. Điểm khác biệt cần nhấn mạnh: token chỉ được xử lý cục bộ.

- Input: dán token. Tách 3 phần theo dấu chấm; giải mã base64url header và payload (an toàn UTF-8), hiển thị JSON đã định dạng.
- Bảng claims: iss, sub, aud, exp, nbf, iat đổi ra thời gian đọc được và trạng thái (expired, not yet valid, valid), ghi chú lệch đồng hồ. Cảnh báo khi alg là none.
- Mặc định không xác minh chữ ký. Tuỳ chọn “Verify signature”: HS256/384/512 với secret (Web Crypto HMAC) và RS256 với public key PEM; kèm cảnh báo không dán secret production lên bất kỳ website nào.
- Không lưu token ở đâu cả (không localStorage, không URL, không analytics); nút Clear.

**Test:** token mẫu công khai của jwt.io

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

cho payload có sub 1234567890, name John Doe, iat 1516239022; với secret your-256-bit-secret thì chữ ký hợp lệ, đổi một ký tự trong secret thì báo không hợp lệ. Token có 2 phần hoặc base64 sai báo lỗi rõ. Kiểm tra sentinel: token không xuất hiện trong URL, storage hay request nào.

### N9 Hash Generator — P2 · S–M

**Route:** /tools/hash-generator. Văn bản và file; SHA-1, SHA-256, SHA-384, SHA-512 bằng Web Crypto; MD5 bằng thư viện nhỏ (ghi rõ MD5 không an toàn cho bảo mật); tuỳ chọn HMAC; ô so sánh hash người dùng dán vào, báo khớp hoặc không. File lớn (> 100 MiB) dùng thư viện hash theo luồng (ví dụ hash-wasm, kiểm license). **Test:** SHA-256 của abc = ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad; SHA-1 của abc = a9993e364706816aba3e25717850c26c9cd0d89d; MD5 của chuỗi rỗng = d41d8cd98f00b204e9800998ecf8427e.

### Backlog tool bổ sung (viết đặc tả đầy đủ theo mẫu khi tới lượt)

| Tool | Route | Đặc tả một dòng | Ưu tiên |
| --- | --- | --- | --- |
| Image to Base64 và ngược lại | /tools/image-to-base64 | Ảnh → data URI hoặc Base64 thô, xem trước, copy dạng CSS/HTML/raw, giới hạn 5 MiB | P1 |
| Favicon Generator | /tools/favicon-generator | PNG/SVG → ICO và PNG 16–512, kèm đoạn HTML link và manifest, tải ZIP | P1 |
| Image Cropper | /tools/image-cropper | Tỉ lệ preset (1:1, 4:3, 16:9, tự do), xoay, lật, xuất JPG/PNG/WebP | P1 |
| Split và Rotate PDF | /tools/split-pdf | Tách theo khoảng trang, xoay trang, dùng pdf-lib | P1 |
| Regex Tester | /tools/regex-tester | Cú pháp JavaScript, cờ, nhóm bắt, tô sáng, chạy trong Worker có timeout 1 giây chống backtracking | P2 |
| Markdown Previewer | /tools/markdown-preview | marked cộng DOMPurify, xuất HTML, copy | P2 |
| Lorem Ipsum Generator | /tools/lorem-ipsum | Đoạn, câu, từ; tuỳ chọn bắt đầu bằng Lorem ipsum | P2 |
| Age Calculator | /tools/age-calculator | Tuổi theo năm, tháng, ngày; ngày sinh nhật kế tiếp | P2 |
| Loan, Compound Interest, Tip, Discount, BMI | /tools/{slug} | Công thức hiển thị rõ, bảng khấu hao xuất CSV; calculator tài chính thường có giá trị quảng cáo cao nhưng phải kiểm bằng dữ liệu N0 | P2 |
| Time Zone Converter | /tools/time-zone-converter | Nhiều múi giờ cạnh nhau, chia sẻ giờ họp, xử lý DST bằng Intl | P2 |
| YAML ↔ JSON | /tools/yaml-to-json | Chuyển hai chiều, báo lỗi có dòng | P2 |
| CSV Viewer | /tools/csv-viewer | Xem, sắp xếp, lọc CSV trong bảng, xuất lại | P3 |
| HTML, CSS, JS Minifier | /tools/minifier | Minify và beautify, hiện % giảm | P3 |

## Phase 8 — Nội dung và tăng trưởng

### C1 Kế hoạch guide — P1 · liên tục

Hiện có 3 guide. Mục tiêu ≥ 15 guide trong 6–8 tuần, mỗi guide gắn với tool và từ khoá thật (xác nhận ở N0).

| Guide | Tool liên quan |
| --- | --- |
| How to compress images without losing visible quality | image-compressor, image-resizer, image-converter |
| HEIC vs JPG: which to use and how to convert | heic-to-jpg, image-converter |
| WebP vs AVIF vs JPG for websites | image-converter, image-compressor |
| How to create a Wi-Fi QR code | qr-generator |
| QR code error correction levels explained | qr-generator |
| How long should a password be | password-generator |
| Base64 explained with examples | base64, image-to-base64 |
| UUID v4 vs v7: when to use which | uuid-generator |
| Percent change vs percentage points | percentage-calculator |
| How to count days between dates, including business days | date-calculator |
| Unix timestamps explained | unix-timestamp-converter |
| JWT structure and common mistakes | jwt-decoder |
| CSV vs JSON: choosing a data format | json-to-csv, csv-to-json |
| How to compare two versions of a document | text-diff |
| WCAG color contrast explained | color-palette, color-converter |

**Chuẩn chất lượng mỗi guide:** ≥ 900 từ; do người có chuyên môn viết hoặc kiểm tra lại, không đăng bản máy sinh chưa biên tập; có ví dụ cụ thể và hình minh hoạ (SVG tự vẽ); dẫn nguồn chính thống (đặc tả, tài liệu chính thức); Article JSON-LD với dateModified thật; link ≥ 3 tool; trả lời trực tiếp câu hỏi ở đầu bài. **Test:** seo-lint cộng script đếm từ và link; kiểm duyệt thủ công trước khi publish.

### C2 Trang ý định hẹp có preset (long-tail) — P2 · M

Chỉ làm khi mỗi trang thực sự khác biệt về hành vi, tránh trang cửa (doorway). Ví dụ: /tools/image-resizer/instagram-post (preset 1080×1080), /tools/image-compressor/jpg, /tools/image-compressor/to-100kb (target size 100 KB). Điều kiện cho mỗi trang: preset được cấu hình thật, ≥ 250 từ nội dung riêng, canonical tự trỏ chính nó, có trong sitemap, tối đa 40 trang ở giai đoạn đầu. **Test:** seo-lint; script kiểm tra preset khác nhau giữa các trang; Playwright mở từng trang và xác nhận cấu hình mặc định đúng.

### C3 Đa ngôn ngữ — P3

Đánh giá sau khi có ≥ 3 tháng dữ liệu Search Console. Nếu có hướng, thử một ngôn ngữ trước (tiếng Việt là lựa chọn rẻ nhất nếu bạn tự kiểm duyệt được nội dung): URL /vi/…, hreflang hai chiều kèm x-default, sitemap có alternates, dịch cả giao diện lẫn nội dung (không chỉ dịch tiêu đề). Chưa làm trước khi bản tiếng Anh ổn định.

### C4 Phân phối ngoài site — việc của owner

Checklist: gửi tool lên các thư mục sản phẩm và danh sách công cụ miễn phí; bài “Show HN” hoặc bài kỹ thuật nhấn mạnh góc “xử lý hoàn toàn trên trình duyệt, không upload”; chia sẻ ở cộng đồng dev và thiết kế đúng nội quy từng nơi; viết bài hướng dẫn trên các nền tảng blog có link về guide. Không mua link, không trao đổi link hàng loạt. Theo dõi nguồn referral bằng analytics.

## Phase 9 — QA và phát hành

### T9.1 Quét chức năng toàn bộ 15 tool — P0 · M

Lý do: tôi chưa chạy được tương tác thật. OpenCode viết test E2E cho từng tool với các ca dưới đây, chạy trên bản hiện tại để ghi nhận hành vi, ghi kết quả vào docs/qa-report.md (cột: tool, ca, pass/fail, ghi chú). Mọi ca fail tạo task bug mới (mã Bxx) với mức ưu tiên; không tự sửa test cho khớp lỗi.

| Tool | Ca kiểm tra và kỳ vọng |
| --- | --- |
| JSON Formatter | Dấu phẩy thừa → báo lỗi có dòng/cột và giữ nguyên input; indent 2, 4, tab đúng; Minify rồi Format cho cùng giá trị; khoá trùng thì giá trị cuối thắng; input vượt giới hạn → thông báo rõ |
| Text Toolkit | “Xin chào” chuyển hoa/thường giữ dấu (XIN CHÀO / xin chào); sắp xếp dòng, bỏ dòng trùng, cắt khoảng trắng, đếm đúng |
| Text Diff | Hai văn bản giống hệt → 0 thay đổi; thêm 1 dòng → 1 dòng added; ghi nhận cách xử lý CRLF so với LF; 5.000 dòng xử lý dưới 1 giây |
| Base64 | “héllo €” ↔ aMOpbGxvIOKCrA==; decode chuỗi @@@ báo lỗi |
| QR Generator | URL, Text, Wi-Fi đều tạo được; giải mã lại bằng thư viện đọc QR trong test cho đúng payload; Wi-Fi dùng định dạng WIFI:T:WPA;S:ten;P:matkhau;; và escape các ký tự đặc biệt; cặp màu tương phản thấp bị từ chối; SVG không chứa script |
| Password Generator | Độ dài 16, mỗi nhóm ký tự được chọn xuất hiện ít nhất một ký tự; 1.000 mật khẩu không trùng; có gọi crypto.getRandomValues (spy); sinh 200.000 ký tự thì mỗi ký tự trong bảng xuất hiện trong ±10% kỳ vọng |
| Color Palette | Tương phản đen/trắng = 21:1; số màu sinh ra đúng cấu hình; copy HEX đúng |
| Color Converter | #3157D5 ↔ rgb(49, 87, 213) ↔ hsl(226, 66%, 51%) (sai số ±1); #FFF mở rộng thành #FFFFFF; giá trị sai báo lỗi |
| UUID Generator | Mỗi UUID khớp ^\[0-9a-f\]{8}-\[0-9a-f\]{4}-4\[0-9a-f\]{3}-\[89ab\]\[0-9a-f\]{3}-\[0-9a-f\]{12}$; 100 UUID không trùng; số lượng 0 hoặc 101 bị chặn |
| Percentage Calculator | 15% của 200 = 30; 50 là 25% của 200; từ 80 lên 100 = +25%; từ 100 xuống 80 = −20%; chia cho 0 báo lỗi |
| Date Calculator | 2026-01-01 đến 2026-12-31 = 364 ngày; 2028-02-28 cộng 1 ngày = 2028-02-29; cộng 1 tháng vào 2026-01-31 → hành vi được ghi rõ trên trang (cắt về 2026-02-28); ngày sai báo lỗi |
| Unit Converter | 1 in = 2,54 cm; 1 mile = 1,609344 km; 0 °C = 32 °F; 100 °C = 212 °F; 1 GB = 1000 MB và 1 GiB = 1024 MiB (nhãn phân biệt rõ) |
| Image Compressor, Resizer, Converter | Dùng fixture ở F1/F2 để ghi nhận hành vi hiện tại trước khi nâng cấp: ảnh hợp lệ, file giả, file quá lớn, ảnh trong suốt sang JPEG, thông báo khi PNG to hơn |

### T9.2 Cross-browser, mobile, offline — P1 · S

Chạy toàn bộ E2E trên chromium, firefox, webkit và thiết bị giả lập Pixel 7, iPhone 14 (Playwright devices). Với các tool ghi nhãn “Offline verified”: tải trang một lần, bật context.setOffline(true), tải lại và chạy tool, phải hoạt động; với tool ảnh ghi “Partial” kiểm tra thông báo khớp thực tế. Riêng WebKit kiểm tra chọn file, kéo thả, tải file xuống.

### T9.3 Checklist phát hành và theo dõi — P0 · S

1. `npm run verify` xanh; Lighthouse đạt ngưỡng ở T0.2.
2. Ma trận redirect của T1.1 đạt trên production; robots.txt, sitemap.xml, ads.txt trả 200 đúng nội dung.
3. Owner nộp sitemap (Search Console, Bing), kiểm tra Coverage sau 7, 14, 28 ngày.
4. Phễu theo dõi: tool\_view → tool\_start → tool\_success → app\_cta\_view → app\_cta\_click. Đặt mục tiêu sau 4 tuần có số liệu nền, không đặt số bịa trước.
5. Chỉ số web: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 ở phần lớn lượt truy cập thật.
6. Rollback: gắn tag cho mỗi release, giữ bản trước; ADS\_ENABLED và các cờ khác tắt được không cần deploy lại.
7. Cập nhật docs/SITE-MAP.md, docs/OWNER-TODO.md, docs/audit-log.md.

## Lộ trình sprint

Thứ tự đặt nền móng SEO và đo lường trước vì Google cần thời gian để lập chỉ mục; quảng cáo để sau cùng vì phụ thuộc nội dung và consent.

| Sprint | Nội dung | Phụ thuộc owner |
| --- | --- | --- |
| 1 (tuần 1) | T0.1, T0.2, T0.3, T1.1, T1.2, T1.3, T1.6, T2.1, T2.2, T5.0, T9.1 | Chọn host chuẩn, token Search Console/Bing, chọn công cụ analytics |
| 2 (tuần 2) | T1.4, T1.5, T1.7, T1.8, T5.2, T5.4, T3.1, T3.2 (ads tắt bằng cờ), T3.3, T4.1, T4.2 | Dữ liệu 2 app, nội dung About/Contact, publisher ID khi có |
| 3 (tuần 3–4) | F1, F3, F4 cùng N1, T5.1, T5.3, T5.5 | Duyệt license WASM |
| 4 (tuần 5–6) | N3, N4, N5, N7, N8, F2, 5 guide đầu của C1, N0 | Dữ liệu từ khoá |
| 5 trở đi | N6, N9, backlog tool, F6, F5, T4.3, T4.4, T5.6, C1 tiếp, C2; bật ads khi đạt T3.4; đánh giá C3 | Quyết định bật ads |

### Chỉ số cần theo dõi hằng tuần

- Số URL được lập chỉ mục so với số URL trong sitemap; số lần hiển thị và click trong Search Console, theo nhóm trang (tool, guide, category).
- Tỉ lệ tool\_success trên tool\_start theo từng tool (tool nào thấp thì xem lỗi hoặc UX).
- Số trang mỗi phiên và tỉ lệ bấm “Continue in…” (F6) sau khi có.
- Tỉ lệ app\_cta\_click trên app\_cta\_view theo tool và vị trí; số lượt tới trang cửa hàng theo UTM.
- Core Web Vitals thực tế theo loại trang, đặc biệt sau khi bật ads.

Tài liệu này là bản đầu tiên. Sau Sprint 1, OpenCode nên cập nhật phần Hiện trạng của từng task bằng số đo thực (Lighthouse, kết quả T9.1) để lần ưu tiên tiếp theo dựa trên dữ liệu thay vì suy đoán.
