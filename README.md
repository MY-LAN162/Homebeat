# Homebeat · An Tâm

Ứng dụng giúp con cái chăm sóc bố mẹ ở xa: nhắc bố mẹ uống thuốc, bố mẹ bấm "ổn" mỗi ngày, nút SOS, và con theo dõi tình hình của bố mẹ.

Viết bằng **React Native (Expo SDK 57)**, chạy được trên cả Android và iPhone.

## Trạng thái hiện tại (bản MVP)

### Đã chạy được

**Trên máy của bố mẹ** (chạy độc lập, không cần internet):

- **Xưng hô theo gia đình:** chọn bố/mẹ/ông/bà và con/cháu, ví dụ "Đến giờ uống thuốc rồi bà ơi", "Cháu ơi, bà ổn".
- **Nhắc uống thuốc:** thông báo hằng ngày theo lịch, có nút **"Đã uống" ngay trên thông báo** (bấm là ghi nhận). Bấm vào thông báo thì mở thẳng màn hình uống thuốc. Chưa bấm thì **tự nhắc lại 2 lần** (vd sau 10 và 20 phút) rồi mới báo con. Trong app có "Đã uống", "Nhắc lại sau 15 phút", "Hết thuốc / không uống được", tự trừ số viên còn lại.
- **Tự đọc to** tên thuốc và số viên khi mở màn hình nhắc thuốc (con bật/tắt trong Cài đặt).
- **Điểm danh:** bấm "ổn" mỗi ngày.
- **Hỏi thăm sức khỏe:** chọn khỏe / hơi mệt / không khỏe, kèm triệu chứng.
- **Nhập huyết áp:** dùng nút + / − cỡ lớn, so với mức con đã đặt.
- **SOS:** giữ nút 3 giây, đếm ngược 3 giây để kịp hủy, rồi ghi nhận SOS (máy con thấy qua đồng bộ), gọi người đầu tiên, có nút gửi tin nhắn kèm vị trí, gọi người tiếp theo, gọi 115. **Mỗi dòng trạng thái chỉ ghi điều đã thật sự xảy ra**: không báo "đã gửi" khi tin nhắn mới được mở ra.
- **Đọc to:** đọc màn hình bằng giọng tiếng Việt.

**Trên máy của con:**

- **Trang chủ gia đình:** cảnh báo trễ thuốc, chưa điểm danh, huyết áp cao, báo mệt, SOS, sắp hết thuốc.
- **Chi tiết từng người:** dòng thời gian trong ngày và biểu đồ huyết áp.
- **Tab Thuốc:** thêm, sửa, xóa thuốc, chọn giờ uống, nhập số viên còn lại, xem tỷ lệ uống đúng giờ trong 7 ngày.
- **Sắp hết thuốc:** hiện ngay trên trang chủ của con, bấm "+30 viên / +60 viên" khi đã mua thêm.
- **Tình hình 30 ngày cho bác sĩ:** huyết áp (biểu đồ, trung bình, cao nhất), tỷ lệ uống thuốc và thuốc hay bỏ lỡ, triệu chứng tự báo, thuốc đang dùng; chọn 7 / 30 / 90 ngày; gửi qua Zalo.
- **Mức sử dụng app (thử nghiệm):** đếm ngay trên máy số lần dùng từng tính năng và tỷ lệ uống thuốc đúng giờ, để biết tính năng nào có ích khi thử với gia đình thật. Không tự gửi đi đâu; người dùng tự bấm "Gửi" nếu muốn.
- **Quét đơn thuốc:** đọc chữ trên đơn, tách tên thuốc, hàm lượng, số viên, sáng/trưa/tối, sau ăn. Dòng chưa chắc được tô cam để con kiểm tra. Thuốc đã có thì cập nhật, không thêm trùng. Bản dùng thử nhận chữ gõ/dán hoặc đơn mẫu; bước chụp ảnh → chữ làm ở bản cài thật.
- **Tab Đi khám:** lịch khám, người đưa đi.
- **Chuẩn bị đi khám:** đếm ngày, câu hỏi cho bác sĩ (gợi ý từ nhật ký 7 ngày: huyết áp cao, quên thuốc, triệu chứng, nhiều loại thuốc; mỗi gợi ý ghi rõ lý do), danh sách đồ cần mang.
- **Ghi lại buổi khám:** chuyển lời nói thành chữ tiếng Việt (bản web dùng nhận dạng giọng nói của trình duyệt), đánh dấu câu hỏi đã hỏi, sửa chữ được.
- **Tóm tắt buổi khám:** lọc lời bác sĩ thành "Bác sĩ nói gì", "Thay đổi thuốc" (bấm để cập nhật lịch nhắc), "Việc cần làm", "Tái khám" (bấm để thêm vào lịch); gửi cho cả nhà qua Zalo/tin nhắn.
- **Chi tiết cảnh báo:** bấm vào cảnh báo để xem hôm nay của bố mẹ, gọi bố mẹ / người thân / hàng xóm, xem vị trí SOS, cách cài để máy không tắt An Tâm, và "Bố ổn rồi, tắt cảnh báo".
- **Tab Gia đình:** người được chăm sóc, mã kết nối 6 số, thứ tự người nhận cảnh báo (kể cả hàng xóm, chỉ báo khi SOS).
- **Cài đặt cảnh báo:** ngưỡng trễ thuốc, giờ điểm danh, mức huyết áp, bỏ qua giờ ngủ, **nơi bố mẹ sống (múi giờ)**: giờ uống thuốc, điểm danh, giờ ngủ tính theo giờ ở đó, kể cả khi con ở nước khác.

Các tính năng "AI" ở trên **không dùng mô hình AI trả phí**: gợi ý và tóm tắt dựa trên quy tắc và dữ liệu đã ghi; đọc chữ trên ảnh và nhận dạng giọng nói dùng dịch vụ có sẵn của điện thoại (miễn phí).

**Dễ dùng cho mọi lứa tuổi:**

- **Hướng dẫn lần đầu 3 bước cho bố mẹ** (bấm "ổn" mỗi sáng → uống thuốc → SOS), chữ to, tự đọc to; xem lại được bằng nút "Xem lại hướng dẫn".
- **Cỡ chữ** Bình thường / Lớn / Rất lớn cho từng máy (Cài đặt).
- Nút "‹ Quay lại" có chữ; "Quay lại" về đúng màn hình trước.

**Máy chủ đồng bộ — miễn phí (Firebase gói Spark, không cần thẻ ngân hàng):** code đã xong và đã chạy thử 2 máy qua Firebase Emulator; cần tạo dự án Firebase để chạy thật (xem mục *Máy chủ đồng bộ* bên dưới).

- **Ghép máy:** con tạo mã 6 số → bố mẹ nhập mã trên máy bố mẹ → máy con hiện "Có máy xin kết nối làm máy của bố…" → con bấm **Đồng ý**. Đoán trúng mã cũng không tự vào được. Mã dùng 1 lần, hết hạn sau 24 giờ.
- **Đồng bộ hai chiều:** con nhập thuốc, lịch khám, người nhận cảnh báo, cài đặt → máy bố mẹ nhận. Bố mẹ uống thuốc, điểm danh, đo huyết áp, bấm SOS → máy con thấy ngay.
- **Mất mạng vẫn chạy:** dữ liệu lưu trên máy; có mạng lại thì tự gửi phần còn thiếu. App chỉ xóa trên máy chủ những gì người dùng thật sự bấm xóa (không bao giờ xóa nhầm khi app tắt giữa chừng).
- **Thông báo cho con (miễn phí qua Expo Push, gửi thẳng từ máy bố mẹ):** SOS, huyết áp cao, báo "không khỏe" gửi ngay; trễ thuốc, chưa điểm danh gửi khi máy bố mẹ chạy nền (khoảng 15 phút một lần, tùy điện thoại cho phép) hoặc khi mở app. Mỗi cảnh báo 1 lần/ngày.
- **Nhịp "còn sống" kèm pin:** máy bố mẹ báo khi mở app, mỗi 15 phút khi đang mở, và khi chạy nền.
- Chưa điền cấu hình Firebase thì app chạy như cũ (chỉ lưu trên máy).

### Để dành cho bước triển khai thật

1. **Tạo dự án Firebase** (gói Spark miễn phí) và **tài khoản Expo** để build file cài (xem các mục bên dưới).
2. **Chụp ảnh → chữ** cho quét đơn thuốc (ML Kit / Apple Vision, chạy trên máy) và **nhận dạng giọng nói trên điện thoại** (`expo-speech-recognition`). Hiện bản web dùng giọng nói của trình duyệt; bản cài cần thêm 2 thư viện này.
3. **Chụp ảnh viên thuốc**.
4. **Hạn chế đã biết của gói miễn phí:** iPhone không đảm bảo giờ chạy nền, nên cảnh báo trễ thuốc có thể đến chậm 15–60 phút; cảnh báo "mất tín hiệu" do máy con tự kiểm tra khi chạy nền, nên cũng có thể chậm. Khi cần đúng giờ hơn: bật Firebase gói Blaze, Cloud Functions trong `functions/` đã viết sẵn.
5. Tài khoản Google Play / Apple để đưa lên kho (khi phát hành rộng).

Ở chế độ thử, có thể xem cả hai vai trò trên một máy: chọn **Dùng thử với dữ liệu mẫu**, rồi vào **Gia đình › Xem màn hình của bố**.

## Chạy thử

```bash
npm install
npx expo start
```

Quét mã QR bằng app **Expo Go** trên điện thoại. Nếu thông báo nhắc thuốc không hiện trong Expo Go, cần tạo bản development build: `npx eas-cli@latest build --profile development`.

Bản chạy trên trình duyệt (để xem nhanh giao diện): `npx expo start --web`.

## Bảo mật và quyền riêng tư

Tất cả miễn phí (Firebase gói Spark, thư viện mã nguồn mở). Đã kiểm thử: 13 kiểm thử luật bảo mật trên Firestore Emulator, 66 kiểm thử app, chạy thử nhiều máy 17 bước.

| Bảo vệ | Chống được gì |
|---|---|
| Chỉ máy trong gia đình đọc/ghi được dữ liệu (luật Firestore) | Người lạ xem thông tin sức khỏe, vị trí |
| Vào gia đình: mã 6 số (1 lần, 24 giờ) **và** người trong gia đình bấm Đồng ý | Đoán trúng mã cũng không vào được |
| Khôi phục khi đổi máy: bố mẹ / người nhà tạo mã cho máy mới; hoặc đăng nhập email đã liên kết (Cài đặt) | Mất quyền vào gia đình khi đổi máy, cài lại app |
| Chỉ máy "quản lý gia đình" gỡ được máy khác; màn hình "Các máy trong gia đình"; chuyển quyền quản lý | Bấm nhầm gỡ máy; máy mất / máy lạ vẫn còn quyền |
| Máy chủ kiểm tra dữ liệu: đúng trường, đúng kiểu, độ dài và số trong khoảng hợp lý | Máy lỗi / mã độc ghi dữ liệu rác, tốn hạn mức |
| Chỉ xóa trên máy chủ thứ người dùng bấm xóa | Mất dữ liệu khi app tắt giữa chừng |
| Dữ liệu trên điện thoại được mã hóa (XChaCha20-Poly1305); khóa giữ trong Keychain / Keystore | Ai lấy được file dữ liệu của app cũng không đọc được |
| Khóa app bằng vân tay / khuôn mặt / mã máy (máy của con; máy bố mẹ không khóa để SOS luôn bấm được) | Người khác cầm máy đã mở khóa |
| Chỉ máy của con / máy quản lý xóa được dữ liệu; vai trò máy lấy theo yêu cầu đã được Đồng ý | Máy bố mẹ nhiễm mã độc xóa dữ liệu cả nhà hoặc tự nâng quyền |
| Máy con tự báo khi máy bố mẹ mất tín hiệu, pin yếu | Máy bố mẹ hết pin, bị tắt mà không ai biết |
| Lời bác sĩ chỉ lưu trên máy ghi, trừ khi bấm chia sẻ | Dữ liệu sức khỏe đi xa hơn cần thiết |
| Chính sách quyền riêng tư (`PRIVACY.md`, trong app), xin đồng ý lần đầu; xóa toàn bộ dữ liệu gia đình (máy quản lý); rời gia đình | Yêu cầu pháp lý về dữ liệu cá nhân nhạy cảm, yêu cầu của kho ứng dụng |

**Còn lại / hạn chế đã biết:**

- **App Check** đã cài trong code (điện thoại: React Native Firebase với Play Integrity / App Attest; web: reCAPTCHA v3 tùy chọn). Còn chờ: Lan đăng ký app trong Firebase console và bật "Enforce" (xem mục *App Check* bên dưới); chưa chạy thử trên điện thoại thật.
- `PRIVACY.md` là **bản nháp**, cần luật sư xem lại; điền email liên hệ trước khi phát hành.
- Bản web (trang dùng thử) không mã hóa dữ liệu trên trình duyệt và không có khóa vân tay.
- Nội dung thông báo (vd "Bố chưa uống thuốc 12:00") hiện trên màn hình khóa của máy con, theo cài đặt thông báo của điện thoại.
- Khi bật Firebase thật: vào **Authentication › Sign-in method** bật **Anonymous** và **Email/Password**.

## App Check (chỉ app thật mới gọi được máy chủ)

Miễn phí. Chặn công cụ giả mạo app (vd dò mã kết nối liên tục để đốt hạn mức miễn phí, làm app ngừng chạy).

Cách hoạt động trong code:
- Điện thoại dùng **React Native Firebase** (`src/services/fbsdk.native.ts`): bản phát hành chứng thực bằng **Play Integrity** (Android) và **App Attest** (iPhone, tự lùi về DeviceCheck nếu máy cũ); bản thử nghiệm (development build) dùng mã debug.
- Web dùng thư viện Firebase JavaScript (`src/services/fbsdk.ts`), App Check bằng reCAPTCHA v3 nếu có `EXPO_PUBLIC_RECAPTCHA_SITE_KEY` (tùy chọn, chỉ cần khi mở bản web cho người dùng thật).
- Phần đồng bộ (`src/services/firebaseSync.ts`) dùng chung cho cả hai.

Các bước Lan làm (một lần):

1. Firebase console › Project settings › **Thêm app Android** (package `co.keendigital.homebeat`) và **app iOS** (bundle `co.keendigital.homebeat`); tải `google-services.json` và `GoogleService-Info.plist`.
2. **Không đưa 2 file này lên GitHub** (repo công khai, đã có trong `.gitignore`). Đưa lên EAS dạng biến môi trường kiểu file:

   ```bash
   npx eas-cli@latest env:create --environment preview --name GOOGLE_SERVICES_JSON --type file --value ./google-services.json
   ```

   ```bash
   npx eas-cli@latest env:create --environment preview --name GOOGLE_SERVICE_INFO_PLIST --type file --value ./GoogleService-Info.plist
   ```

   (`app.config.js` tự đọc 2 biến này; build trên máy thì chỉ cần để 2 file ở thư mục gốc.)
3. Lấy dấu vân tay chứng chỉ ký app Android (SHA-256): `npx eas-cli@latest credentials` › Android › xem "SHA256 Fingerprint". Thêm vào Firebase console › Project settings › app Android.
4. Firebase console › **App Check** › đăng ký app Android với **Play Integrity**, app iOS với **App Attest** (bật thêm DeviceCheck).
5. Bản development build: chạy app, xem log có dòng mã debug App Check, thêm mã đó trong App Check › Manage debug tokens (hoặc đặt sẵn `EXPO_PUBLIC_APPCHECK_DEBUG_TOKEN`).
6. Chạy thử vài ngày, xem tab **Metrics** của App Check thấy yêu cầu "verified", rồi bấm **Enforce** cho **Cloud Firestore** và **Authentication**. Sau khi Enforce, công cụ giả mạo app sẽ bị chặn.

Lưu ý: Expo Go không chạy được React Native Firebase; dùng bản cài (EAS build) như mục dưới.

## Cài lên điện thoại thật (file APK cho Android)

Đã cấu hình sẵn (`eas.json`, `app.json`): quyền thông báo, vị trí khi SOS, biểu tượng thông báo, kênh "Nhắc uống thuốc". Lan chỉ cần tài khoản Expo miễn phí (https://expo.dev/signup).

```bash
npx eas-cli@latest login
```

```bash
npx eas-cli@latest init
```

(Lệnh `init` tạo dự án trên Expo và tự thêm mã dự án vào `app.json`. Cần mã này để máy con nhận được thông báo đẩy.)

```bash
npx eas-cli@latest build -p android --profile preview
```

Build chạy trên máy chủ của Expo khoảng 15–25 phút, xong sẽ có **link tải file APK**: gửi link qua Zalo, mở trên điện thoại Android, cho phép "cài ứng dụng không rõ nguồn" là cài được. Gói miễn phí của Expo có giới hạn số lần build mỗi tháng.

- **Cấu hình Firebase** (khi đã có dự án Firebase): file `.env` không được gửi lên máy build, nên thêm từng biến bằng lệnh, ví dụ `npx eas-cli@latest env:create --environment preview --name EXPO_PUBLIC_FIREBASE_API_KEY --value <giá trị>` (làm tương tự cho các biến trong `.env.example`).
- **iPhone:** cần tài khoản Apple Developer (khoảng 99 USD/năm) và đăng ký từng máy thử (`npx eas-cli@latest device:create`), rồi build với `-p ios`.
- Đã thử sinh mã native Android (`expo prebuild`) với cấu hình này: thành công.

## Chi phí khi triển khai thật

Trong lúc làm và dùng thử: 0đ (chạy bằng Firebase Emulator và bản web). Khi có người dùng thật:

| Khoản | Ít người dùng | Nhiều người dùng |
|---|---|---|
| Firebase gói Spark (đăng nhập, lưu và đồng bộ dữ liệu) | 0đ, miễn phí 50.000 lượt đọc + 20.000 lượt ghi mỗi ngày | Vượt hạn mức thì lên Blaze, trả phần vượt |
| Cloud Functions (chỉ gói Blaze, phải gắn thẻ) | Khoảng 0đ (2 triệu lượt gọi/tháng miễn phí) | Khoảng 0,4 USD / triệu lượt vượt + thời gian chạy |
| Thông báo đẩy Expo | Miễn phí | Miễn phí |
| Build app (EAS) | Gói miễn phí có giới hạn số build/tháng | Gói trả phí 19–99 USD/tháng nếu build nhiều |
| Phần "AI" (chạy trên điện thoại) | 0đ | 0đ |
| Kho ứng dụng | Google Play ~25 USD một lần, Apple ~99 USD/năm (cần kiểm tra lại) | Như bên trái |

Ước tính (chưa đo thật): mỗi gia đình ~50 lượt ghi + ~100 lượt đọc/ngày, nên gói miễn phí đủ cho khoảng vài trăm gia đình. Nguồn giá: [Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [Expo pricing](https://expo.dev/pricing). Giá có thể đổi, xem lại trang chính thức trước khi mua.

## Rà lại tính năng: cái gì thật sự được dùng

Nguyên tắc: chỉ thêm tính năng người dùng sẽ dùng thường xuyên và mang lại giá trị rõ; không làm "cho đủ".

| Mức dùng | Tính năng | Ghi chú |
|---|---|---|
| Hằng ngày (giá trị chính) | Nhắc thuốc, bấm "ổn", con xem tình hình | Đã rút việc ghi uống thuốc còn 1 bước (nút trên thông báo) và tự nhắc lại 2 lần |
| Hiếm nhưng quan trọng nhất | SOS | Đã sửa để không báo sai trạng thái |
| Hằng tháng | Sắp hết thuốc, chuẩn bị đi khám, bảng 30 ngày | Đã thêm nút "Đã mua thêm" và bảng 30 ngày cho bác sĩ |
| Cần thử thật trước khi làm thêm | Quét đơn thuốc (đơn viết tay khó đọc), ghi âm và tóm tắt buổi khám (phòng khám ồn) | Chưa đầu tư thêm cho tới khi có số liệu từ "Mức sử dụng app" |
| Không làm | Chat, gọi video (đã có Zalo), đếm bước, trò chơi, trợ lý AI trò chuyện | Dễ làm ra rồi bỏ đó |

**Cách quyết định tiếp:** thử với 5–10 gia đình trong 2 tuần, xem màn hình *Mức sử dụng app* (tỷ lệ uống đúng giờ, số lần phải nhắc lại, màn hình nào không ai mở), rồi giữ, bỏ hoặc làm tiếp theo số liệu.

## Thứ tự triển khai (Lan chốt 12/11/2026): việc tốn phí làm cuối

1. **Miễn phí, làm trước:** Expo (build file cài Android, 30 lần/tháng miễn phí) → Firebase gói Spark (đồng bộ 2 máy, đưa trang web lên `*.web.app`) → thử trên điện thoại thật, sửa lỗi.
2. **Tốn phí, làm cuối cùng:** Google Play Console (25 USD, một lần: thanh toán, mã giới thiệu, lên Google Play) · Apple Developer (99 USD/năm: bản iPhone) · Firebase Blaze (trả theo dùng: Cloud Functions báo đúng giờ hơn, kiểm tra hóa đơn) · tên miền riêng (vd antam.vn) · xin Apple quyền "Critical Alerts" cho SOS (đi kèm Apple Developer).

## Trang web làm lại phần đầu, có ảnh và video thật (25/12/2026)

Lan góp ý: trang không thu hút, không có thông điệp nổi bật, không có ảnh và video. Đã sửa:
- **Phần đầu trang** có thông điệp lớn: "Con ở xa vẫn biết bố mẹ hôm nay ổn". Kèm hai nút "Dùng thử miễn phí 30 ngày" và "▶ Xem video 30 giây".
- **4 điểm nổi bật** ngay dưới thông điệp: SOS miễn phí mãi mãi · Bố mẹ bấm 1 nút · Đọc to tiếng Việt · Không quảng cáo, không bán dữ liệu.
- **Ảnh màn hình app thật** (máy bố và máy con), thay cho khung điện thoại vẽ bằng code. Trên điện thoại, ảnh hiện ngay trong màn hình đầu.
- **Video 30 giây** quay màn hình app: con nhắn bố → bố xem, trả lời "Cảm ơn con ❤" → đến giờ uống thuốc → con thấy. Có bản MP4 và WebM để chạy trên mọi trình duyệt.
- **Dải ảnh app** kéo ngang, có nút ‹ › và phím mũi tên: uống thuốc, bố trả lời, thẻ y tế, con nhắn bố, một ngày của bố.
- Ảnh và video tạo bằng `node scripts/make-media.mjs` từ bản dùng thử với dữ liệu mẫu (Bố Hùng, Mẹ Thu, con Hà, không phải người thật), lưu ở `web/media/`. App đổi thì chạy lại lệnh này. `scripts/make-web.mjs` chép thư mục media sang `landing/`.
- Không dùng ảnh người hay lời khen bịa. Ảnh gia đình thật và nhận xét của khách thật cần Lan cung cấp, kèm sự đồng ý của họ.
- Bản build tới sẽ chặn quyền `SYSTEM_ALERT_WINDOW` (hiện trên ứng dụng khác): thư viện tự thêm vào, app không dùng, Google Play hay hỏi.

## Hỗ trợ, góp ý, câu hỏi thường gặp trong app (02/01/2027)

- **Màn hình `/help`**, dùng chung cho máy con và máy bố mẹ:
  - máy con mở từ Gia đình › "Hỗ trợ và góp ý" hoặc Cài đặt;
  - máy bố mẹ mở từ trang chủ › "Cần giúp? Hỏi đáp và góp ý";
  - máy bố mẹ có chữ to hơn và nút đọc to cho từng câu trả lời.
- **Gọi / Zalo hỗ trợ:**
  - điền số vào `SUPPORT_PHONE` và `SUPPORT_ZALO` trong `src/domain/support.ts`;
  - để trống thì app ẩn các nút này và hiện câu "số hỗ trợ sẽ có ở đây";
  - **hiện đang để trống, chờ Lan cho số**.
- **Góp ý:**
  - Nội dung lưu ở `families/{id}/feedback`, gồm nội dung góp ý, vai trò máy, phiên bản app và hệ điều hành. Không gửi kèm số đo hay thuốc.
  - Người trong gia đình gửi được, không sửa được sau khi gửi. Chỉ chủ gia đình đọc được. Nhóm An Tâm đọc trong Firebase console.
  - Góp ý bị xóa khi gia đình xóa dữ liệu.
  - Máy chưa nối máy chủ thì báo "chưa gửi được".
  - Chính sách quyền riêng tư (bản 5, chưa phát hành) có thêm mục góp ý.
- **Câu hỏi thường gặp:** 10 câu, lọc theo máy con hoặc máy bố mẹ, nội dung đã đối chiếu với app.
- **Kiểm tra:**
  - typecheck và lint sạch;
  - 155 kiểm thử app, thêm 4 bài;
  - `test:rules` 34/34, thêm bài cho góp ý;
  - `npm run e2e` 56/56;
  - đã chụp màn hình máy con và máy bố mẹ.
- **Chưa kiểm tra:** gửi góp ý lên Firebase thật (chưa có dự án Firebase).

## Nhạc nền cho video kể chuyện (02/01/2027)

- Nhạc tự soạn bằng máy (`python3 scripts/make-music.py` → `web/media/an-tam-nhac.wav`), không dùng nhạc của ai, không vướng bản quyền. Nhịp 80, khớp từng cảnh: sáng và trưa ấm áp, chiều khó thở chùng xuống, tối yên lại, kết bằng hợp âm trưởng.
- Đã ghép vào cả bản ngang và bản dọc (MP4 AAC 96 kbps, WebM Opus 64 kbps). `scripts/make-story.mjs` tự ghép nhạc nếu có file nhạc.
- Video kể chuyện trên trang web bỏ chế độ tắt tiếng sẵn. Người xem bấm phát là nghe nhạc.

## Nối máy đo huyết áp và đồng hồ qua Health Connect (27/12/2026)

Bố mẹ đo bằng máy như mọi ngày, số đo tự vào An Tâm. Bố mẹ không phải bấm số.
- **Cách hoạt động:** app của máy đo (Omron Connect, Samsung Health, Mi Fitness, Huawei Health, Withings…) ghi số vào **Health Connect** của Android. An Tâm chỉ **đọc** huyết áp và nhịp tim, không đọc gì khác và không ghi gì vào Health Connect.
- **Bật trên máy bố mẹ:**
  - đường dẫn: màn hình Ghi huyết áp → "Máy đo có Bluetooth? Nối để số tự vào";
  - các bước: cài Health Connect nếu máy chưa có → bấm "Nối máy đo" → chọn "Cho phép".
- **Lấy số khi nào:** khi mở app, khi quay lại app, và 15 phút một lần khi đang mở. Mỗi lần lấy số của 7 ngày gần nhất.
- **Xử lý số đo:**
  - bỏ số đã có, kể cả số bố mẹ tự nhập cùng lần đo (cùng số, cách nhau không quá 10 phút);
  - bỏ số sai;
  - ghép nhịp tim đo trong vòng 3 phút;
  - ghi tên máy đo.
- **Số đo từ máy dùng như số tự nhập:** gửi các con, báo khi cao (chỉ số đo trong 2 giờ gần đây, để số cũ không báo dồn), đưa vào bảng 30 ngày. Máy con hiện "đo bằng máy Omron…".
- **Thay đổi kỹ thuật:**
  - thư viện `react-native-health-connect` 5.2.0 (bản 6 cần React Native 0.89, app đang dùng 0.86);
  - quyền `health.READ_BLOOD_PRESSURE`, `health.READ_HEART_RATE`;
  - Android tối thiểu 8.0 (API 26), trước đây là 24;
  - Firestore rules nhận thêm trường `src` và `dev`, nhịp tim không còn bắt buộc;
  - chính sách quyền riêng tư bản 5 có thêm phần Health Connect, nên người dùng sẽ được hỏi đồng ý lại.
- **Kiểm tra:**
  - typecheck và lint sạch;
  - 151 kiểm thử app, thêm 6 bài cho số đo từ máy;
  - `test:rules` 33/33;
  - `npm run e2e` 56/56;
  - tạo thử phần Android (`expo prebuild`): đủ quyền, có màn hình chính sách của Health Connect, minSdk 26;
  - build APK trên EAS thành công: https://expo.dev/artifacts/eas/DdNs9WI9kC80_Dwax61JsrjIntN-tKEJKsHirpwOowM.apk (bản 2db7d5ce, link hết hạn 10/01/2027). Đã mở file APK ra kiểm tra: minSdk 26, có 2 quyền đọc huyết áp và nhịp tim, không còn quyền `SYSTEM_ALERT_WINDOW`.
- **Chưa làm / chưa kiểm tra được:**
  - **Thử với máy đo thật:** cần điện thoại Android và một máy đo có app ghi vào Health Connect.
  - **iPhone (Apple Health):** chưa làm, vì app chưa có bản iPhone. Thư viện HealthKit cần thêm module gốc.
  - **Lấy số khi app đóng hẳn:** cần thêm quyền đọc nền của Health Connect. Hiện chỉ lấy khi bố mẹ mở app.
  - **Đồng hồ báo té ngã:** Health Connect không có dữ liệu này, nên không làm được qua đường này.
  - **Trước khi lên Google Play:** phải khai báo quyền Health Connect trong Play Console (Google duyệt tới 7 ngày, cộng 5–7 ngày làm việc để có hiệu lực). Khi người dùng bấm "chính sách" trong Health Connect, nên mở thẳng màn hình chính sách của app (hiện mở trang chủ app).

## Chia phiên trực giữa anh chị em (27/12/2026)

Mỗi tuần một người con nhận cảnh báo "cần chú ý" trước, để cả nhà không bị báo dồn dập cùng lúc.
- **Gửi theo phiên trực:** trễ thuốc, chưa báo ổn, huyết áp cao, "không khỏe", hết thuốc / không uống được. Các thông báo này chỉ tới máy người trực. Anh chị em khác vẫn thấy cảnh báo trong app.
- **Luôn báo cả nhà, không theo phiên:** SOS, đau ngực, khó thở. Lời nhắn của bố mẹ cũng gửi cả nhà.
- **Báo bù:** trễ thuốc hoặc chưa báo ổn quá 30 phút mà vẫn chưa xong thì máy của mọi người cũng tự báo, ghi "Tuần này Hà trực…".
- **An toàn khi thiếu máy:** máy người trực chưa có mã nhận thông báo (chưa cài app, tắt thông báo) thì gửi tất cả như trước.
- **Màn hình** "Chia phiên trực" (tab Gia đình hoặc dòng "Tuần này … trực" trên trang chủ của con):
  - bật / tắt chia phiên;
  - thứ tự trực (đổi thứ tự chỉ áp dụng từ tuần sau);
  - lịch các tuần tới;
  - **đổi lượt** khi bận: người thay trực tuần này, người bận trực bù vào lượt của người kia, không ai phải trực 2 tuần liền.
- **Máy bố mẹ:** dòng "Tuần này con Hà lo cho bố", bấm để gọi.
- **Cách nhận ra máy của ai:** máy con ghi kèm tên người dùng máy (tên ký khi nhắn bố mẹ). Mỗi người cần ký đúng tên như trong danh sách.
- **Tuần tính từ thứ Hai** theo giờ nơi bố mẹ sống. Lịch đồng bộ cho cả nhà trong phần cài đặt gia đình. Firestore rules kiểm tra dữ liệu: tối đa 10 người, ngày đúng dạng, tên máy tối đa 60 ký tự.
- **Kiểm tra:**
  - typecheck và lint sạch;
  - 145 kiểm thử app, thêm 8 bài cho phiên trực;
  - `test:rules` đạt hết, thêm bài cho phiên trực;
  - `npm run e2e` 56/56;
  - chụp màn hình bản dùng thử: đổi lượt cập nhật đúng trang chủ của con và máy bố.
- **Chưa kiểm tra được:** gửi thông báo thật tới đúng máy người trực. Việc này cần Firebase thật và 2 điện thoại.

## Video kể chuyện gia đình và mục "Tất cả chức năng" (25/12/2026)

- **Video hoạt hình 48 giây** "Một ngày của Hà và bố" (`web/media/an-tam-cau-chuyen.mp4/.webm`), đặt đầu phần video. Nội dung theo giờ trong ngày:
  - 7:10 bố bấm "Con ơi, bố ổn" → máy Hà hiện "Bố Hùng: Khỏe".
  - 12:00 máy đọc to nhắc bố uống thuốc → Hà đang họp thấy "Bố đã uống thuốc".
  - 3:30 chiều bố báo khó thở → máy Hà kêu, Hà gọi ngay → máy bố hiện "Con Hà đã thấy".
  - 8:00 tối Hà nhận tóm tắt cả ngày và gửi bố lời nhắn bằng giọng nói.
  - Kết bằng logo, thông điệp và "Dùng thử miễn phí 30 ngày".
- Nhân vật vẽ minh họa, trên video có ghi rõ là hoạt hình. Dựng từ `web/story/story.html`, quay bằng `node scripts/make-story.mjs`. Font Be Vietnam Pro dùng giấy phép SIL OFL, kèm ở `web/story/fonts/OFL.txt`.
- **Bản khổ dọc 9:16** (1080x1920, 48 giây, khoảng 3,5 MB): `web/media/an-tam-cau-chuyen-doc.mp4`, cho Facebook, Zalo, TikTok, Reels. Phía trên là Hà, phía dưới là bố, có dải nền tối sau phụ đề cho dễ đọc khi tắt tiếng. Tạo bằng `node scripts/make-story.mjs --doc`. Trên trang web có link tải bản này.
- Video quay màn hình app vẫn giữ, đặt ngay dưới với tiêu đề "Và đây là app chạy thật".
- **Mục "Tất cả chức năng"**: 34 chức năng chia 4 nhóm (Cho bố mẹ, Cho con, Thuốc và đi khám, Gia đình và an toàn).
- **Bảng so sánh** thêm 5 dòng: lời nhắn giọng nói, đau ngực/khó thở báo gấp, thẻ y tế, chụp đơn thuốc, tóm tắt mỗi tối/tuần.
- Đề xuất chức năng chưa làm, chờ Lan chọn:
  - chia phiên trực giữa anh chị em;
  - gợi ý xu hướng huyết áp và giờ uống thuốc;
  - danh bạ gọi nhanh có ảnh, nút Zalo;
  - nút "Bố đi ra ngoài / Đã về nhà";
  - nhắc uống nước, đi bộ;
  - xuất PDF cho bác sĩ;
  - video kể chuyện khổ dọc cho Facebook/Zalo.

## Tổng kết đợt 25/12/2026 và việc còn lại

**Đã làm trong đợt này** (chi tiết ở các mục bên dưới):
- Pháp lý: bố mẹ tự đồng ý, điều khoản sử dụng, chính sách bản 4, trang chính sách / điều khoản / xóa dữ liệu, giấy phép mã nguồn mở, âm SOS tự tạo.
- An toàn: đau ngực / khó thở báo gấp, huyết áp không gửi số cũ, thuốc trễ lên đầu trang, SOS luôn thấy không cần cuộn.
- Giọng đọc và câu chữ tiếng Việt tự nhiên hơn. Màu, cỡ chữ, nút dễ nhìn, dễ bấm hơn.
- Chức năng mới: lời nhắn giọng nói, bố mẹ trả lời một chạm, chuỗi ngày uống thuốc đủ, âm lịch, thẻ y tế, danh sách thuốc cần mua, máy con nhắc lịch khám, tóm tắt tuần.
- Trang web: phần chức năng mới, quyền riêng tư, ô đồng ý ở form đăng ký, link pháp lý, thêm hỏi đáp.

**File cài Android (APK) bản 25/12/2026:** https://expo.dev/artifacts/eas/8jZk4lyYmVpM0QcetLPWVwBivsR8YiNiIfVtZoeCl5E.apk (build trên EAS, dự án mylannis-team/homebeat). Bản này chưa nối Firebase nên chạy trên một máy.

**Kết quả kiểm tra cuối:** typecheck, lint, 137 kiểm thử app, `test:rules` 31/31, `npm run e2e` 56/56, `npm run e2e:sync` 21/21, robot bấm thử `npm run audit:buttons` 348 nút trên 28 màn hình (335 chạy đúng, 13 khóa đúng lúc, 0 cần xem), bản APK build trên EAS. Trang dùng thử: https://claude.ai/artifact/82ooNwGBUTM6nyudz4aQt4 · Báo cáo nút: https://claude.ai/artifact/KwsptkchfuSuLdkQCab5Yk · Trang web: https://claude.ai/artifact/HF7CpDnLQPgve1Dcmec7tj

**Việc Lan cần làm (theo thứ tự):**
1. **Cài APK lên điện thoại Android và thử thật:** giọng đọc tiếng Việt, ghi / nghe lời nhắn giọng nói, chụp ảnh thuốc, quét đơn, nhắc thuốc, SOS.
2. **Tạo dự án Firebase** (gói Spark miễn phí) để hai máy đồng bộ với nhau. Hướng dẫn từng bước ở mục "Máy chủ đồng bộ".
3. **Điền tên công ty và email liên hệ** (`OPERATOR`, `CONTACT` trong `src/domain/privacy.ts`), rồi chạy `npm run privacy-md`.
4. **Gặp luật sư:** hồ sơ đánh giá tác động xử lý dữ liệu và hồ sơ chuyển dữ liệu ra nước ngoài (Nghị định 13/2023, Luật Bảo vệ dữ liệu cá nhân), xem lại chính sách và điều khoản, tra nhãn hiệu "An Tâm".
5. **Các việc tốn phí, để cuối:** Google Play Console (25 USD), Apple Developer (99 USD/năm), Firebase Blaze nếu cần, tên miền.

## Dễ dùng hơn và chức năng mới (25/12/2026)

Ba người rà soát chạy song song: giao diện và dễ dùng, ngôn ngữ và giọng đọc, chức năng đã nối chưa. Đã sửa:

**An toàn**
- **Đau ngực / khó thở** (màn "Kể con nghe"): báo **gấp** cho các con, kể cả khi bố chọn "khỏe". Máy bố hiện màn hình đỏ có nút "Gọi 115" và "Gọi con".
- **Huyết áp**: số mặc định là lần đo trước, nên phải chỉnh số trên hoặc số dưới thì mới lưu được. Không còn lỡ gửi lại số cũ.
- **Thuốc đến giờ / trễ**: thẻ thuốc lên đầu trang chủ bố mẹ, nền cam, ghi "Đã trễ 1 giờ 30 phút".

**Giọng đọc** (`src/services/speech.ts`, `src/domain/spoken.ts`)
- Chọn giọng tiếng Việt có sẵn trên máy, ưu tiên giọng chất lượng cao.
- Trước khi đọc, đổi chữ cho tự nhiên: "07:30" → "7 giờ rưỡi sáng", "30/9" → "ngày 30 tháng 9", "140/90" → "140 trên 90", "5mg" → "5 mi-li-gam", "1/2 viên" → "nửa viên", "BV" → "bệnh viện". Bỏ biểu tượng cảm xúc và dấu "·".
- Nút Đọc to bấm lần nữa thì dừng, và tự dừng khi rời màn hình.
- Màn hình SOS tự đọc khi mở, và đọc trước khi mở cuộc gọi.
- Màn hình thuốc: tự đọc và nút Đọc to dùng cùng một câu, gồm cả công dụng thuốc và tên nút "Bố đã uống".
- Đã thêm nút đọc ở màn hình chưa đến giờ uống.

**Câu chữ**
- Lời chào: "Con chào bố, chúc bố buổi sáng vui khỏe" (con không gọi tên bố mẹ).
- "Giữ máy" (dễ hiểu nhầm là giữ máy điện thoại) đổi thành "để điện thoại bên cạnh". "Vì sao bố chưa uống" đổi thành "Bố chưa uống được thuốc lúc… ạ?".
- Tin nhắn SMS SOS: "cần giúp gấp… Gọi lại ngay".
- Sửa câu trong hướng dẫn, huyết áp, thông báo trễ thuốc, mất tín hiệu, tóm tắt (đúng khi là ông bà).

**Dễ nhìn, dễ bấm**
- Viền ô / nút chưa chọn `#8C857A` đạt tương phản 3:1; màu cam `#9A4409` đạt 4,5:1 khi làm chữ.
- Nút có khoảng đệm trên dưới, chip cao 48px.
- Chữ không bị cỡ chữ hệ thống phóng thêm quá 1,3 lần (app đã có cỡ chữ riêng).
- Nút Đọc to và SOS lớn theo cỡ chữ đã chọn.
- Thanh tab của con có biểu tượng (`@expo/vector-icons`). Trang dùng thử nhúng sẵn font biểu tượng.
- Thuốc mẫu có tên thật (Bisoprolol, Atorvastatin) thay cho "[Thuốc…]".

**Chức năng mới**
- **Bố mẹ nhắn lại các con bằng một nút**:
  - Câu có sẵn: "Cảm ơn con ❤", "Bố khỏe, con yên tâm", "Gọi cho bố nhé", "Bố cần mua đồ".
  - Hiện ngay sau khi bố xem lời nhắn, hoặc qua nút "💬 Nhắn các con".
  - Máy con nhận thông báo; trang chủ con hiện lời bố nhắn hôm nay.
  - Luật máy chủ: máy bố mẹ chỉ tạo được tin `fromParent` cho chính mình.
- **Chuỗi ngày uống thuốc đủ**: "❤ 7 ngày liền bố uống thuốc đủ. Giỏi quá!" (`doseStreak`).
- **Ngày âm lịch** trên trang chủ bố mẹ (`src/domain/lunar.ts`, thuật toán Hồ Ngọc Đức). Đã kiểm tra với Tết 2024–2027 và tháng 6 nhuận năm 2025.
- **Thẻ y tế** trên máy bố mẹ: hồ sơ sức khỏe, thuốc đang uống, số người nhà, nút gọi. Có hướng dẫn điền "Thông tin khẩn cấp / Thẻ y tế" của điện thoại để người lạ xem được khi máy khóa.
- **Gửi danh sách thuốc cần mua** (tab Thuốc): thuốc còn ≤ 7 ngày, số viên cần mua cho 30 ngày, gửi qua Zalo.
- **Máy con nhắc lịch khám của bố mẹ**: tối hôm trước và 2 tiếng trước, ghi ai đưa đi và số câu hỏi đã chuẩn bị. Bấm thông báo mở màn hình chuẩn bị đi khám.
- **Tóm tắt tuần** tối Chủ nhật trên máy con: % uống thuốc, số ngày báo ổn, huyết áp trung bình. Tính trên máy, không gửi đi đâu.
- **Lời nhắn bằng giọng nói** (`src/components/VoiceRecorder.tsx`, `src/services/voice.ts`, thư viện `expo-audio`, `expo-file-system`).
  - Con bấm "🎤 Ghi âm lời nhắn", nói tối đa 30 giây (đủ 30 giây thì tự dừng), nghe thử rồi gửi. Trước khi xin quyền micro, app giải thích.
  - File ghi âm nhỏ: AAC 32 kbit/s một kênh, khoảng 120 KB cho 30 giây. File được nhúng vào tin nhắn trên Firestore, vì Firebase Storage cần gói trả phí. Luật máy chủ chỉ nhận chuỗi `data:audio/...`, tối đa 250.000 ký tự, độ dài ≤ 60 giây.
  - Máy bố mẹ: đọc to một câu báo rồi tự phát giọng của con (nếu bật tự đọc), có nút to "▶ Nghe lời con nhắn". Phát to cả khi iPhone đang để im lặng.
  - **Cần build lại bản cài** (thư viện có phần chạy trên máy). Chưa nghe thử trên điện thoại thật; trên trình duyệt đã ghi, gửi và phát được (`npm run e2e`, micro giả).
- Đã chạy: 137 kiểm thử app, `test:rules` 31/31, `npm run e2e` 56/56, gói JS Android build được.
- **Cần điện thoại thật** để nghe giọng đọc tiếng Việt và chỉnh tốc độ đọc (hiện để 0,8).

## Pháp lý và quyền riêng tư (25/12/2026)

- **Bố mẹ tự đồng ý trên máy của mình** (`src/app/parent/consent.tsx`, lời trong `src/domain/consent.ts`).
  - Vào gia đình xong, máy bố mẹ hiện màn hình chữ to, tự đọc to: máy sẽ gửi gì cho các con, chỉ người nhà xem, đổi ý lúc nào cũng được.
  - "Bố đồng ý" ghi `consentAt` vào hồ sơ của chính bố. "Bố chưa đồng ý" rời gia đình.
  - Rút lại đồng ý: màn hình "Con đổi điện thoại?" › "không muốn chia sẻ nữa".
- **Hồ sơ sức khỏe chờ đồng ý** (bệnh nền, dị ứng, nhóm máu, BHYT, địa chỉ…).
  - Hồ sơ chỉ nằm trên máy của con. `toDoc` không gửi lên máy chủ khi chưa có `consentAt`, và `mergeRemote` giữ hồ sơ trên máy khi bản máy chủ chưa có.
  - Bố bấm đồng ý thì máy con tự gửi hồ sơ lên.
  - Màn hình chi tiết bố mẹ ghi rõ "Hồ sơ chỉ lưu trên máy này cho tới khi bố đồng ý".
  - Luật máy chủ: máy bố mẹ chỉ ghi được `consentAt` của chính mình.
- **Điều khoản sử dụng** (`src/domain/terms.ts`, màn hình `/terms`, file `TERMS.md`). Gồm:
  - App không phải thiết bị y tế, không thay cấp cứu (gọi 115).
  - Thông báo có thể trễ hoặc không đến; giới hạn trách nhiệm.
  - Gia đình, mã kết nối, không theo dõi người khác khi họ không biết.
  - Gói cước, dùng thử, hủy và hoàn tiền qua Google Play / App Store; mã giới thiệu.
  - Nội dung máy tự tạo (đọc đơn, chuyển giọng nói) có thể sai.
  - Xóa dữ liệu, khiếu nại.
- **Màn hình xin đồng ý** dẫn tới cả chính sách lẫn điều khoản. Chính sách lên **bản 4**, nên người dùng được hỏi đồng ý lại. Bản 4 thêm: chuyển dữ liệu ra nước ngoài (máy chủ Singapore), bố mẹ tự đồng ý, đơn vị chịu trách nhiệm, thời hạn trả lời 7 ngày.
- **Trang web công khai** (`npm run privacy-md` tạo cùng lúc với PRIVACY.md, TERMS.md): `landing/chinh-sach.html`, `landing/dieu-khoan.html`, `landing/xoa-du-lieu.html`. Google Play và App Store yêu cầu có link chính sách và link xóa dữ liệu.
- **Giấy phép mã nguồn mở** (`npm run licenses`, màn hình Cài đặt › Giấy phép mã nguồn mở).
  - Kết quả kiểm tra: 961 thư viện, đều cho dùng thương mại (MIT 720, Apache-2.0 140, ISC, BSD, MPL-2.0 cho lightningcss, CC-BY-4.0 cho caniuse-lite).
  - `node-forge` có hai giấy phép: dùng theo giấy phép BSD.
  - Không có thư viện GPL, AGPL hay không rõ giấy phép.
- **Âm SOS tự tạo bằng công thức** (`scripts/make-sos-sound.py`): hai nốt Si5 - Fa#5 lặp 7 lần, 6,2 giây. Không lấy từ nguồn nào, nên không vướng bản quyền.
- Firebase CLI bản 16 cần Java 25, máy này có Java 21, nên các lệnh dùng `firebase-tools@15.40.0` (`npm run emulators`, `test:rules`).
- **Cần Lan điền trước khi phát hành:** `OPERATOR` (tên công ty, mã số doanh nghiệp, địa chỉ) và `CONTACT` (email bảo vệ dữ liệu) trong `src/domain/privacy.ts`, rồi chạy `npm run privacy-md`. Hiện đang để chỗ trống `[...]`, mình không tự điền.
- **Còn phải làm với luật sư hoặc cơ quan nhà nước:** hồ sơ đánh giá tác động xử lý dữ liệu và hồ sơ chuyển dữ liệu ra nước ngoài (Nghị định 13/2023, Luật Bảo vệ dữ liệu cá nhân), người phụ trách bảo vệ dữ liệu, thông báo với Bộ Công Thương nếu bán hàng, tra và đăng ký nhãn hiệu "An Tâm", thành lập doanh nghiệp, hóa đơn và thuế.
- Đã chạy: 124 kiểm thử app, `test:rules` 29/29, `npm run e2e` 49/49, `npm run e2e:sync` 21/21 (có bước bố tự đồng ý).

## Cảnh báo đợt 3 (13/11/2026): chắc chắn hơn khi mất mạng hoặc tắt app

- **Gửi lại thông báo khi mất mạng** (`src/services/outbox.ts`, `src/domain/outbox.ts`).
  - Áp dụng cho SOS, không khỏe, huyết áp cao, không uống thuốc, con đã thấy SOS, lời nhắn.
  - Nếu chưa tới được dịch vụ Expo, thông báo được giữ lại trên máy và gửi lại: mỗi phút khi đang mở app, khi mở lại app, và mỗi lần chạy nền.
  - SOS giữ tối đa 12 giờ, tin khác 6 giờ. Tin gửi trễ ghi rõ "Xảy ra lúc HH:MM, gửi trễ vì máy mất mạng".
  - Nếu đã tới dịch vụ mà máy nhận báo lỗi (ví dụ máy đã gỡ app) thì không gửi lại.
- **Máy con tự báo khi máy bố mẹ không báo được** (`childMissedAlerts`).
  - Máy con đọc dữ liệu mới nhất từ máy chủ, khi đang mở app (15 phút một lần) và khi chạy nền.
  - Sau mốc máy bố mẹ lẽ ra đã báo 30 phút, nếu bố mẹ vẫn trễ thuốc hoặc chưa điểm danh, máy con tự hiện cảnh báo "Máy của bố có thể chưa báo được (tắt app, mất mạng)". Mỗi cảnh báo một lần mỗi ngày.
  - Trường hợp này cần cho iPhone của bố mẹ khi đã tắt hẳn app.
- **SOS trên iPhone là "time-sensitive"**: vẫn hiện khi bật Tập trung / Không làm phiền. `app.json` đã thêm quyền `com.apple.developer.usernotifications.time-sensitive`. Phải bật quyền này cho mã ứng dụng khi có tài khoản Apple Developer.
- **"Mất tín hiệu" tính cả việc bố mẹ vừa làm** (uống thuốc, điểm danh, đo huyết áp, SOS), không chỉ nhịp chạy nền. iPhone ít cho chạy nền nên trước đây dễ báo nhầm.
- **Màn hình khóa không lộ chi tiết sức khỏe.** Thông báo không còn ghi số huyết áp, triệu chứng, tên thuốc, link vị trí; chi tiết xem trong app. Vị trí SOS vẫn có trong app và trong tin nhắn SMS từ máy bố mẹ. Lời nhắn của con cho bố mẹ vẫn hiện nội dung, để bố mẹ đọc ngay.
- Kiểm thử thêm: `src/domain/__tests__/batch3-alerts.test.ts`, 6 bài.
- Đã chạy: 121 kiểm thử app, `npm run e2e` 49/49, `npm run e2e:sync` 20/20, gói JS Android build được.
- **Cần điện thoại thật** để thử:
  - Gửi lại sau khi bật lại mạng.
  - Máy con tự báo khi chạy nền (iPhone không hứa giờ chạy).
  - SOS hiện được khi đang bật Không làm phiền.

## Đồng bộ đợt 2 (13/11/2026): không đè dữ liệu của nhau

- **Chỉ gửi phần thay đổi.** Trước đây, sửa một trường là gửi đè cả tài liệu. Nay `diffData` (`src/domain/syncdiff.ts`) tạo lệnh `update` chỉ gồm các trường đổi, kèm danh sách trường bị bỏ (gỡ bằng `deleteField`). Tài liệu mới vẫn ghi cả tài liệu. Kết quả:
  - Máy bố mẹ có bản cũ (lúc mất mạng) ghi số viên còn lại thì **không đè giờ uống** con vừa sửa.
  - "Hủy SOS" (máy bố mẹ) và "Con đã thấy" (máy con) không còn đè nhau.
  - Hai con sửa hai trường khác nhau của cùng một thuốc / lịch khám thì giữ được cả hai thay đổi.
  - **Thuốc đã xóa không bị máy khác tạo lại**: cập nhật một tài liệu không còn thì máy chủ báo "not-found", và app bỏ qua.
- **Cài đặt gia đình ghi từng mục** (`settings.x`). Mục bị tắt, ví dụ nhắc đo huyết áp, được gỡ trên máy chủ, không còn "sống lại" trên máy bố mẹ.
- **Duyệt máy mới:** ghi "Đồng ý" và thêm máy vào gia đình trong **cùng một lần ghi**. Bài chạy thử hai máy bắt được lỗi máy mới thấy "đã đồng ý" trước khi thật sự được thêm vào; đã sửa. Luật dùng `getAfter` để kiểm tra.
- **Ô nhập có giới hạn độ dài khớp với máy chủ:** tên 60, tên thuốc 100, dị ứng 300, địa chỉ 200, số điện thoại 20; các ô khác mặc định 120. Gõ dài quá không còn làm máy chủ từ chối.
  - Năm sinh: tới năm hiện tại, không còn cố định tới 2025. Luật dùng `request.time.year()`.
- Sự kiện cũ hơn 120 ngày được bỏ khỏi máy (máy chủ vẫn giữ), để máy không nặng dần.
- Kiểm thử thêm:
  - 3 bài trong `sync.test.ts`: máy bố mẹ có bản cũ; thuốc đã xóa không bị tạo lại; tắt cài đặt.
  - Luật cho kiểu ghi cài đặt từng mục.
- Đã chạy: 115 kiểm thử app, `test:rules` 28/28, `npm run e2e` 49/49, `npm run e2e:sync` 20/20.

## Bảo mật đợt 1 (13/11/2026): bịt 4 lỗ hổng mức cao

Một đợt rà soát tìm ra 4 lỗ hổng mức cao. Cả 4 đã bịt, và có kiểm thử luật cho từng kiểu tấn công (`functions/rules-test/rules.test.ts`, nhóm "đợt bảo mật 13/11").

1. **Máy bố mẹ tự nâng thành máy của con.** Trước đây máy bố mẹ tự ghi "từ chối" vào yêu cầu của mình, xóa yêu cầu đó, rồi được coi là máy của con.
   - Nay chỉ máy của con (hoặc máy quản lý) mới duyệt được.
   - Chỉ duyệt được yêu cầu đang chờ; đã quyết thì không đổi được.
   - Máy còn trong gia đình không tự xóa được yêu cầu của mình.
   - Yêu cầu chưa được Đồng ý thì không có vai trò nào.
2. **Lừa qua điện thoại.** Kẻ gian gọi nhờ bố mẹ "đọc mã rồi bấm Đồng ý".
   - Máy bố mẹ **không tạo mã và không duyệt máy mới** nữa.
   - Màn hình "Con đổi điện thoại?" chỉ còn hướng dẫn (lấy lại bằng email, hoặc nhờ anh chị em tạo mã) và cảnh báo đỏ "Không đọc mã số nào cho người gọi điện thoại", có nút đọc to.
3. **Mã kết nối dễ dò.**
   - Mã tạo bằng bộ sinh số ngẫu nhiên an toàn (`expo-crypto`), không còn dùng `Math.random`.
   - Mã mời người nhà chỉ sống **1 giờ**. Mã cho máy bố mẹ vẫn **24 giờ**, vì con gửi qua Zalo và bố mẹ cài sau. Luật máy chủ chặn mã sống lâu hơn các mức này.
   - Mã bị xóa sau khi Đồng ý **hoặc Từ chối**.
   - Chỉ thêm vào gia đình được máy có yêu cầu đã được Đồng ý. App ghi "Đồng ý" trước, thêm máy sau.
   - Việc giới hạn số lần thử mã cần bật App Check: chờ có dự án Firebase.
4. **Hàm máy chủ cũ `redeemPairingCode`** cho vào gia đình không cần duyệt: đã xóa.

Siết thêm:
- **Máy bố mẹ chỉ ghi được việc của chính mình:** uống thuốc, điểm danh, huyết áp, SOS (tạo và hủy), "Đã xem" tin nhắn, số viên còn lại, cỡ chữ.
  - Máy bố mẹ không sửa được thuốc, giờ uống, cài đặt, hồ sơ, và **không đổi được số người nhận SOS**.
  - Nhịp "còn sống" chỉ máy của đúng bố/mẹ đó ghi được.
- Ảnh thuốc phải là ảnh nhúng `data:image/...`, không nhận đường link ra ngoài (link ngoài có thể dùng để theo dõi địa chỉ mạng của máy bố mẹ).
- Thứ trong tuần chỉ nhận 0–6. Tạo gia đình không được kèm trường lạ.
- **Gửi dữ liệu lên không còn bị kẹt:** trước đây một tài liệu bị máy chủ từ chối làm hỏng cả lượt gửi. Nay app gửi lại từng tài liệu, bỏ qua cái bị từ chối, để SOS và uống thuốc vẫn lên được.

Chưa làm được: luật Firestore không kiểm tra được từng phần tử trong danh sách (giờ uống, câu hỏi…), mới chỉ giới hạn số phần tử. App tự kiểm tra trước khi ghi.

Đã chạy: `test:rules` 28/28, 112 kiểm thử app, `npm run e2e` 49/49, `npm run e2e:sync` 20/20. Bài chạy thử hai máy đã đổi: máy bố chỉ thấy hướng dẫn và cảnh báo; máy con tạo mã cho máy mới và duyệt.

## Bổ sung lần 9 (13/11/2026): hồ sơ sức khỏe, ảnh thuốc, ghi âm và đọc đơn trên điện thoại

### Hồ sơ sức khỏe của bố mẹ
- Trường mới của `Member`: năm sinh, bệnh nền (chọn nhanh 12 bệnh hay gặp + ô "bệnh khác"), dị ứng thuốc/thức ăn, nhóm máu (A/B/AB/O, Rh), số thẻ BHYT, bệnh viện/bác sĩ hay khám, địa chỉ nhà. Đều không bắt buộc.
- Nhập ở **bước "Thêm bố hoặc mẹ"** lúc mới cài (mở sẵn, có nút "Để sau") và ở **Gia đình › bố mẹ › Hồ sơ sức khỏe › Sửa** (`src/app/child/member-edit.tsx`, ô nhập dùng chung `src/components/HealthForm.tsx`).
- Dùng ở đâu:
  - **Màn hình SOS trên máy bố mẹ**: thẻ trắng "THÔNG TIN Y TẾ · đưa cho người cấp cứu xem". Tin nhắn SOS kèm dị ứng.
  - **Bảng 30 ngày cho bác sĩ**, kể cả bản gửi Zalo, có mục "Hồ sơ". Địa chỉ không đưa vào bảng này.
  - **Cảnh báo dị ứng** khi thêm thuốc và khi kiểm tra đơn quét. App so tên thuốc với dị ứng đã ghi, theo cả nhóm thuốc: dị ứng penicillin thì cảnh báo amoxicillin/augmentin, aspirin thì cảnh báo ibuprofen… (`src/domain/health.ts`). Lưu vẫn được sau khi bấm "Vẫn lưu". Đây chỉ là gợi ý để hỏi lại bác sĩ hoặc dược sĩ, danh sách nhóm thuốc chưa đầy đủ.
  - Ô bệnh viện khi thêm lịch khám gợi ý sẵn nơi khám quen.
- Luật máy chủ: thêm trường vào `members` (năm sinh 1900–2025, tối đa 20 bệnh, dị ứng ≤ 300 ký tự…).
- Chính sách quyền riêng tư lên **bản 3**, nên người dùng sẽ được hỏi đồng ý lại.

### Chụp ảnh viên thuốc
- **Thuốc › sửa / thêm thuốc › Ảnh viên thuốc**: có nút "📷 Chụp ảnh" (camera, cắt vuông quanh viên thuốc), "Chọn ảnh có sẵn" và "Bỏ ảnh".
  - Ảnh thu nhỏ còn 240px JPEG (khoảng 10–20 KB). Ảnh lưu thẳng trong dữ liệu thuốc trên Firestore, không dùng Firebase Storage vì Storage cần gói Blaze trả phí. Luật máy chủ cho `photoUri` tối đa 60.000 ký tự.
  - Ảnh hiện ở danh sách thuốc của con, và hiện to (96px) trên màn hình uống thuốc của bố mẹ.
- **Xin quyền camera dễ hiểu** (`src/services/permission.ts`, dùng chung cho micro):
  - Trước khi máy hiện hộp thoại của hệ thống, app giải thích camera dùng để làm gì.
  - Nếu đã bị chặn hẳn, app hiện nút "Mở Cài đặt" kèm chỉ dẫn bật lại.
  - "Chọn ảnh có sẵn" dùng bộ chọn ảnh của hệ thống nên không cần xin quyền.
  - `app.json` có plugin `expo-image-picker` với câu xin quyền tiếng Việt và tắt quyền micro của plugin này.
- Đã thử trên bản web: chọn ảnh có sẵn rồi lưu, danh sách thuốc có ảnh, máy bố mẹ hiện ảnh (`npm run e2e`). **Chưa thử được trên điện thoại thật** phần mở camera và hộp thoại xin quyền.

### Ghi lời bác sĩ thành chữ trên điện thoại
- Bản cài trên điện thoại dùng `src/services/listen.native.ts` (thư viện `expo-speech-recognition` ~57.1.1, bản hợp với SDK 57) để nhận giọng nói tiếng Việt `vi-VN`. Thư viện này gọi bộ nhận giọng nói có sẵn trong máy: Google trên Android, Apple trên iPhone, nên miễn phí.
  - Máy tự dừng khi im lặng lâu thì app tự bật lại, cho tới khi người dùng bấm "Tạm dừng".
- Bản web vẫn dùng Web Speech API của Chrome (`listen.ts`).
- Trước khi xin quyền micro, app giải thích micro dùng để làm gì. Nếu bị từ chối:
  - App dừng ghi và báo "có thể gõ tay".
  - Nếu đã bị chặn hẳn thì hiện nút "Mở Cài đặt".
  - Nếu máy không có dịch vụ nhận giọng nói, ví dụ Android không có ứng dụng Google, app báo rõ lý do.
- Đã thêm câu xin quyền micro và quyền nhận giọng nói (iPhone) bằng tiếng Việt trong `app.json`.
- Đã kiểm tra: typecheck, gói JS Android build được (`expo export -p android`), e2e bản web 49/49. **Cần điện thoại thật** để thử nghe tiếng Việt, độ chính xác, và việc tự bật lại khi im lặng.

### Chụp đơn thuốc, máy tự đọc chữ
- **Thuốc › 📷 Quét đơn thuốc** trên bản cài: có nút "📷 Chụp đơn thuốc" và "Chọn ảnh đơn có sẵn".
  - Thư viện `expo-text-extractor` đọc chữ ngay trên điện thoại (Android: Google ML Kit, iPhone: Apple Vision). Miễn phí, ảnh không gửi đi đâu và không được lưu.
  - Đọc xong, app sửa các lỗi hay gặp như "5rng" → "5mg", "500 mq" → "500mg" (`cleanOcr` trong `src/domain/rx.ts`), rồi tách thuốc như trước và mở màn hình "Kiểm tra lại đơn thuốc".
  - Nếu đọc được chữ nhưng chưa nhận ra thuốc, chữ đã đọc được đưa vào ô "Gõ hoặc dán" để con sửa lại, không phải gõ từ đầu.
- Bản web vẫn dùng đơn mẫu hoặc gõ / dán chữ.
- Plugin `plugins/withMlkitOcr.js` báo Android tải sẵn mô hình đọc chữ khi cài app.
- Đã sửa lỗi cấu hình: plugin chụp ảnh đặt `microphonePermission: false` làm mất câu xin quyền micro trên iPhone. Thiếu câu này thì app bị iOS đóng khi ghi âm. Giờ cả hai plugin dùng cùng một câu.
- Kiểm thử thêm: `src/domain/__tests__/ocr.test.ts` dùng chữ giống máy đọc từ ảnh (mất dấu, khối chữ rời, có phần đầu đơn).
- **Chưa kiểm tra được** độ chính xác trên đơn thuốc thật: chữ viết tay, đơn in mờ, đơn dạng bảng nhiều cột. iPhone đọc theo tiếng Anh nên có thể mất dấu tiếng Việt; tên thuốc và các từ "sang / toi / sau an" vẫn nhận được vì app so khớp không dấu. Cần thử trên điện thoại thật với vài đơn thật.

Đã chạy lần 9: typecheck, lint, 112 kiểm thử app, `npm run e2e` 49/49, `test:rules` 22/22, `npm run e2e:sync` 19/19, gói JS Android và iPhone build được (`expo export`). **Cần bản cài** (APK hoặc development build; Expo Go không có các thư viện này) để thử camera, micro và đọc chữ.

## Gói cước và giới thiệu bạn bè trong app (12/11/2026)

- `src/domain/billing.ts`: dùng thử 30 ngày; giá Nhỏ 89.000đ / Vừa 119.000đ / Lớn 179.000đ (năm: trả 10 tháng); mỗi gia đình một **mã giới thiệu 6 ký tự** (không có 0, O, 1, I). Giảm **10%** cho gia đình được giới thiệu, **5%** cho người giới thiệu, trong 2 tháng đầu sau khi gia đình được giới thiệu bắt đầu trả phí. Giới thiệu nhiều nhà: không cộng %, mỗi nhà thêm 2 tháng giảm 5%. Hai loại giảm không cộng nhau (lấy mức cao hơn). Gói năm chỉ giảm phần 2 tháng đầu.
- Màn hình **Gia đình › 🎁 Gói của gia đình và giới thiệu bạn bè**: còn bao nhiêu ngày dùng thử, chọn gói (theo tháng / năm, giá đã trừ giảm), mã của gia đình + nút gửi qua Zalo, nhập mã của người quen. Trang chủ con nhắc khi còn ≤ 5 ngày dùng thử.
- Máy chủ: `families/{id}/meta/billing`, `referralCodes/{mã}`, `referralCodes/{mã}/uses/{mã nhà được giới thiệu}`. Quy tắc: không đổi được ngày dùng thử / mã của mình / mã đã nhập; chỉ ghi được lượt giới thiệu khi gói của mình thật sự đã nhập mã đó.
- **Chưa thu tiền thật**: `src/services/purchases.ts` báo "sắp mở thanh toán" cho tới khi có tài khoản Google Play Console (25 USD) / Apple Developer (99 USD/năm), tạo gói đăng ký đúng mã `antam.<gói>.<month|year>` và thêm thư viện thanh toán. `BILLING_ENFORCED = false`: chưa khóa tính năng nào. Khi bật: SOS và chuông nhắc thuốc trên máy bố mẹ **không bao giờ bị khóa**.
- Giới hạn cần biết: Google Play / App Store không cho tự giảm giá một gói đang gia hạn; phần giảm 5% cho người giới thiệu sẽ phải làm bằng "ưu đãi" của cửa hàng hoặc tặng thêm ngày dùng (quyết khi mở cửa hàng). Ghi "đã trả" hiện do máy ghi sau khi cửa hàng báo thành công; khi có Cloud Functions (gói Blaze) nên để máy chủ kiểm tra hóa đơn.

Trang **KeenDigital** (https://claude.ai/artifact/3xCLyN8phvqnebfcay3qLv): phần Homebeat dài đã rút thành một thẻ **An Tâm** (giá từ 89.000đ, dùng thử 30 ngày, −10% / −5%, SOS 0đ) dẫn sang trang sản phẩm; bỏ nút đổi tiền tệ; điều khoản sửa "dùng thử 30 ngày", "máy tự đọc đơn thuốc".

## Trang web sản phẩm (12/11/2026)

- Bản xem trước: https://claude.ai/artifact/HF7CpDnLQPgve1Dcmec7tj (nguồn: `web/an-tam-web.html`). Tên **An Tâm**, giá 89.000 / 119.000 / 179.000đ mỗi tháng (theo năm: trả 10 tháng), dùng thử **30 ngày**, SOS miễn phí mãi mãi.
- **Giới thiệu bạn bè** (Lan chốt): gia đình được giới thiệu giảm **10%**, người giới thiệu giảm **5%**, trong **2 tháng đầu** sau khi gia đình được giới thiệu hết dùng thử và bắt đầu trả phí. Link `?gt=MÃ` điền sẵn mã giới thiệu; `?ma=482913` hiện mã kết nối cho bố mẹ.
- Form đăng ký: trong bản xem trước lưu vào kho dữ liệu của trang (chỉ quản trị đọc). Khi đưa lên tên miền thật cần nối Firestore. App **chưa có** phần thanh toán và mã giới thiệu: phải làm trước khi thu phí.
- `landing/index.html`: trang ngắn chỉ để tải app và nhập mã (Firebase Hosting).

## Bổ sung lần 8 (10/11/2026): các mục còn lại từ đợt rà

- **Huyết áp**: bấm vào số để gõ thẳng, giữ nút + / − để số chạy nhanh, xem 3 lần đo trước kèm câu "cao/thấp hơn lần trước". Nút "🩺 Ghi huyết áp" trên trang chủ bố mẹ.
- **Nhắc đo huyết áp** mỗi ngày (con chọn 07:00 / 08:00 / 20:00 hoặc không nhắc trong Cài đặt). Bấm thông báo mở thẳng màn nhập.
- **Máy bố mẹ tắt thông báo**: trang chủ bố mẹ hiện thẻ đỏ "Máy chưa bật chuông nhắc thuốc" kèm nút bật. Nhịp "còn sống" gửi kèm cờ này nên máy con có cảnh báo "Máy của bố đang tắt thông báo" (mỗi ngày một lần).
- **Lịch khám**: sửa, xóa (hỏi lại), chọn ngày bằng nút (14 ngày tới) và giờ hay khám, ô bệnh viện (chọn lại nơi đã khám), nút "🗺 Chỉ đường" mở Google Maps.
- **Thuốc theo đợt / cách ngày / theo thứ**: chọn "Dùng lâu dài" hoặc 5/7/10/14/30 ngày, hết đợt máy tự dừng nhắc và không báo "sắp hết thuốc". Có thuốc không uống hằng ngày thì máy bố mẹ đặt nhắc cho từng ngày (7 ngày tới, chạy nền đặt lại mỗi ngày).
- **Tóm tắt buổi tối cho con** lúc 20:00 (giờ nơi bố mẹ sống), không kêu: "Bố Hùng: thuốc 2/3 lần (chưa uống 19:00), báo ổn lúc 07:10, huyết áp 130/80". Tắt được trong Cài đặt. Máy con đọc dữ liệu mới nhất từ máy chủ trước khi tóm tắt.
- **Người nhận cảnh báo**: sửa, đổi thứ tự (↑ ↓), báo số điện thoại sai và không cho lưu.
- **Hướng dẫn "giữ app chạy"** hiện theo loại máy của bố mẹ (iPhone / Android), không theo máy của con.
- **Tin gửi mã kết nối** có 3 bước làm và link tải app (`EXPO_PUBLIC_DOWNLOAD_URL`; chưa có link thì ghi "người gửi sẽ gửi file cài", không bịa link).
- Cài đặt đổi chữ "không di chuyển" thành "Không nhận được tín hiệu từ máy bố mẹ" (app không đo việc đi lại).

Đã chạy: typecheck, lint, 93 kiểm thử app, `npm run e2e` 46/46, `test:rules` 20/20, `npm run e2e:sync` 19/19. **Cần điện thoại thật**: chuông nhắc đo huyết áp, tóm tắt 20:00 khi chạy nền (iPhone không đảm bảo giờ chạy nền), thẻ "chưa bật chuông" khi tắt thông báo.

## Bổ sung lần 7 (10/11/2026): gói an toàn khi dùng hằng ngày

Từ đợt rà toàn bộ app (chỗ có thể làm bố mẹ uống sai thuốc, hoặc cả nhà không biết khi có chuyện):

- **Không uống thuốc sớm**: còn hơn 60 phút tới giờ uống thì màn thuốc chỉ báo "CHƯA ĐẾN GIỜ · lần tới lúc 20:00", không có nút "Đã uống", không đọc "đến giờ uống thuốc". Trước đây mở app lúc 10h có thể bấm "Đã uống" cho thuốc 20h.
- **"Hết thuốc / không uống được"**: hỏi lý do (Hết thuốc / Không uống được / Bấm nhầm), báo ngay cho con. Hết thuốc thì số viên còn lại về 0. Máy con hiện cảnh báo "Bố không uống thuốc 07:00 · Hết thuốc: …" thay cho "trễ thuốc".
- **Bấm nhầm thì hoàn tác**: "Đã uống" và "ổn" có 6 giây "Bấm nhầm, hoàn tác" trước khi ghi. Bấm "ổn" nhiều lần trong 10 phút chỉ tính một lần.
- **Nửa viên**: chọn nhanh nửa viên, 1, 1 viên rưỡi, 2 viên, hoặc gõ số lẻ. App hiện và đọc "nửa viên", "1 viên rưỡi".
- **Nút "📞 Gọi con …"** trên trang chủ bố mẹ, tách khỏi SOS.
- **Con ghi hộ** "Bố đã uống rồi (con hỏi qua điện thoại)" ngay trên cảnh báo trễ thuốc.
- **Thử chuông**: "Thử chuông nhắc thuốc" ở bước cấp quyền của bố mẹ; "Thử chuông cảnh báo / SOS" ở bước tạo mã và trong Cài đặt của con. Chuông kêu sau 3 giây.
- **SOS**: ghi đúng "Đã mở số của Hà, nếu chưa nghe chuông bấm nút gọi màu xanh" và đọc to câu đó, vì trình gọi điện có thể chỉ hiện số. Vị trí lấy vị trí hiện tại (chờ tối đa 6 giây), lâu quá mới dùng vị trí cũ (chỉ nhận nếu dưới 30 phút).

Đã chạy: typecheck, lint, 84 kiểm thử app, `npm run e2e` 42/42 (có hoàn tác "ổn", "Đã ghi" khi uống thuốc, chặn uống sớm), `test:rules` 18/18, `npm run e2e:sync` 19/19. **Cần điện thoại thật**: thử chuông, đọc to khi SOS, vị trí.

## Bổ sung lần 6 (10/11/2026): thông báo hai chiều, cỡ chữ cho bố mẹ

Trang xem trước (duyệt trước khi làm): https://claude.ai/artifact/1KS8hCHJLUFoUfYMtNTPUm

- **Máy con xin quyền thông báo** ở bước tạo mã và trên trang chủ (thẻ vàng nếu chưa bật, nút "Mở Cài đặt" nếu đã chặn). Trước đây máy con không bao giờ xin quyền, nên không nhận được cảnh báo nào.
- **Ba mức thông báo**, mỗi mức một kênh Android (`src/domain/levels.ts`):

  | Mức | Dùng cho | Âm thanh | Rung |
  |---|---|---|---|
  | Khẩn cấp (kênh `sos`) | SOS | Âm riêng `assets/sounds/sos.wav`, dài | Rung dài 4 lần; xin vượt chế độ Không làm phiền (người dùng phải cho phép) |
  | Cần chú ý (`canh-bao`) | Trễ thuốc, không khỏe, huyết áp cao, mất tín hiệu, lời nhắn, lịch khám, con đã thấy SOS | Âm thường | Rung 2 lần |
  | Thông tin (`thong-tin`) | Pin yếu, đổi lịch thuốc / lịch khám | Không kêu | Không rung |

  iPhone: SOS dùng âm riêng nhưng **không kêu khi máy để im lặng** (cần Apple duyệt quyền Critical Alerts, chưa xin).
- **Màn hình SOS đỏ toàn trang trên máy con**: gọi bố mẹ, nút "Con đã thấy, đang xử lý", vị trí, gọi hàng xóm, 115.
- **"Con đã thấy"**: con bấm thì máy bố mẹ hiện thẻ xanh "Con Hà đã thấy SOS" (trên màn SOS và trang chủ) và nhận thông báo.
- **Nhắn bố mẹ**: 5 câu có sẵn theo cách xưng hô hoặc tự viết (tối đa 100 chữ). Máy bố mẹ hiện chữ thật to, tự đọc to, bấm "Đã xem"; máy con thấy "Bố đã xem lúc …".
- **Nhắc lịch khám cho bố mẹ**: 19:00 tối hôm trước và 2 tiếng trước giờ khám (thông báo trên máy, không cần mạng).
- **Con đổi lịch thuốc / lịch khám khi máy bố mẹ không mở app**: máy bố mẹ tự cập nhật giờ nhắc khi chạy nền (15–60 phút), báo nhẹ "Con vừa cập nhật lịch…". Cảnh báo trễ thuốc cũng dùng lịch mới.
- **Cỡ chữ máy bố mẹ**: nút "Aa Chữ to hơn" trên trang chủ, 4 mức (Lớn, Rất lớn, Cực lớn, Khổng lồ). Lưu theo từng bố/mẹ nên con chỉnh hộ được ở trang chi tiết của bố/mẹ. App vẫn theo cỡ chữ đã chỉnh trong cài đặt điện thoại.
- Chính sách quyền riêng tư lên phiên bản 2 (thêm lời nhắn và "đã thấy"): mở app sẽ hỏi đồng ý lại.

Đã chạy: typecheck, lint, 81 kiểm thử app, 5 logic máy chủ, `npm run e2e` 41/41, `test:rules` 17/17, `npm run e2e:sync` 19/19 (có thêm: con nhắn → bố đã xem; bố SOS → con "đã thấy" → máy bố thấy). **Chưa kiểm tra được** (cần điện thoại thật): âm SOS, rung, kênh thông báo, vượt chế độ im lặng, thông báo khi máy khóa.

## Bổ sung lần 5 (10/11/2026): mất tín hiệu, pin yếu, người nhà cùng theo dõi, bảo mật

- **Máy con tự báo khi máy bố mẹ mất tín hiệu** (quá số giờ con đặt, mặc định 3 giờ) **hoặc pin còn ≤ 15%**. Máy con chạy nền, đọc nhịp "còn sống" của máy bố mẹ và tự hiện thông báo, nên vẫn báo được khi máy bố mẹ đã tắt / hết pin. Miễn phí (không cần Cloud Functions). Bấm vào thông báo mở thẳng chi tiết cảnh báo.
- **Mời anh chị em cùng theo dõi:** màn hình đầu có lựa chọn "Người nhà mời tôi cùng theo dõi"; tab Gia đình có mục "Người cùng theo dõi" và nút gửi mã qua Zalo.
- **Bảo mật:** chỉ máy của con hoặc máy quản lý xóa được dữ liệu; vai trò của máy lấy theo yêu cầu vào gia đình đã được Đồng ý (máy bố mẹ không tự đổi thành máy con).
- **Thư viện:** cập nhật bản vá trong cùng phiên bản (Expo 57.0.32, Firebase 13.2.0); lỗ hổng đã biết 31 → 23 (còn lại cần lên phiên bản lớn hoặc nằm trong công cụ build).

Đã chạy: 71 kiểm thử app, 5 logic máy chủ, typecheck, lint, đóng gói Android/web, `npm run e2e` 38/38, `npm --prefix functions run test:rules` 16/16, `npm run e2e:sync` 17/17 (chạy lại trên emulator ngày 10/11/2026, đều đạt).

## Kiểm tra lần 4 (1/11/2026): hướng dẫn, cỡ chữ, bản cài, đồng bộ miễn phí

56 kiểm thử app + 5 logic máy chủ + 8 luật bảo mật đạt; typecheck, lint sạch; đóng gói Android / iOS / web không lỗi; thử sinh mã native Android (`expo prebuild`) thành công; `npm run e2e` 34/34; `npm run e2e:sync` 8/8 (chạy 3 lần liên tiếp).

Lỗi phát hiện khi chạy thử 2 máy và đã sửa:

| Lỗi | Ảnh hưởng | Đã sửa |
|---|---|---|
| App tắt / tải lại giữa lúc đang lưu → lần mở sau gửi lệnh xóa bố/mẹ, thuốc, nhật ký lên máy chủ | **Mất dữ liệu cả gia đình**, máy bố kẹt "Đang tải" (xảy ra ngẫu nhiên) | Chỉ xóa trên máy chủ thứ người dùng bấm xóa; có kiểm thử |
| Máy bố mở lại app ngay sau khi được đồng ý (dữ liệu chưa về) → về màn chọn vai trò; màn hình bố mẹ trắng khi chưa có dữ liệu | Tưởng chưa kết nối | Vào thẳng màn hình bố mẹ, hiện "Đang tải dữ liệu từ máy của con…" |
| Mã đã dùng vẫn hiện, không có nút tạo mã mới | Không thêm được máy thứ hai | Ẩn mã đã dùng / hết hạn, luôn có nút tạo mã |
| Dòng "Chưa có máy chủ đồng bộ" hiện cả khi đã kết nối; nút đổi vai trò / nạp dữ liệu mẫu hiện trên gia đình thật | Hiểu nhầm, dễ bấm nhầm làm rối dữ liệu | Chỉ hiện khi chưa kết nối |

## Sửa lỗi lần 3 (1/11/2026): trang dùng thử báo "not found" và lỗi điều hướng

Chạy thử lại theo **hành trình người dùng thật** (31 bước, mỗi bước kiểm tra màn hình đang hiện trước mắt), trên máy chủ thử giống Artifact (chỉ phục vụ 1 đường dẫn): **31/31 đạt**, không có lỗi trang.

| Lỗi | Ảnh hưởng | Đã sửa |
|---|---|---|
| Trang dùng thử đổi đường dẫn thật khi chuyển màn hình | Tải lại trang / có bản cập nhật → "not found" | Đường dẫn ảo trong bộ nhớ (`scripts/make-test-page.py`) |
| "Quay lại" ở màn hình con về Trang chủ thay vì màn trước | Lạc đường | Thanh tab quay lại theo lịch sử |
| Mở thẳng màn hình (từ thông báo, tải lại) bấm "Quay lại"/"Đã uống" không làm gì | Bố mẹ bị kẹt | Không có màn trước thì về trang chủ đúng vai trò |
| Màn "Hôm nay bố thấy thế nào?" và màn nhắc thuốc không có nút Quay lại | Bố mẹ không biết thoát | Thêm nút |
| Nút Quay lại chỉ là "‹" | Người lớn tuổi không hiểu | Thành "‹ Quay lại" |
| Đổi vai trò xong không về được màn hình con | Tưởng mất dữ liệu | Nút "Tiếp tục với gia đình đã có" |

Chạy thử tự động: `npm run e2e` (build bản web, tạo trang dùng thử, bấm qua 31 bước như người dùng; cần `npm i -D playwright && npx playwright install chromium` trên máy mới). Làm trang dùng thử: `npm run test-page` → `.e2e/artifact/an-tam.html`.

## Kiểm tra lần build này (1/11/2026, lần 2)

47 bài kiểm thử app + 5 logic máy chủ đạt; typecheck, lint sạch; đóng gói Android / iOS / web không lỗi; chạy thử 30 bước qua mọi màn hình (kể cả SOS, mua thêm thuốc, bảng 30 ngày), không có lỗi console.

Lỗi phát hiện thêm và đã sửa:
- **SOS có thể báo "Đã gửi"** khi tin nhắn mới chỉ được mở ra (cuộc gọi chen vào trước khi bấm Gửi).
- **Bấm thông báo nhắc thuốc chỉ mở trang đầu**, chưa có nút "Đã uống" trên thông báo; không nhắc lại khi bố mẹ chưa bấm.
- **Tỷ lệ uống thuốc 30 ngày ra 20%** vì tính cả những ngày app chưa dùng (thuốc nhập từ bản cũ): giờ chỉ tính từ ngày đầu có nhật ký → 90%.
- Tab Thuốc còn dòng cũ "Quét đơn thuốc bằng AI: sẽ có ở bản sau" dù đã có nút Quét đơn: đã bỏ.

Lưu ý: nút "Đã uống" trên thông báo, tự nhắc lại và tự đọc to chỉ chạy trên điện thoại thật (bản cài), không xem được trên trang dùng thử web. Logic đã có kiểm thử.

## Kiểm tra lần build trước (1/11/2026, lần 1)

**Đã chạy:** typecheck, lint, 41 bài kiểm thử app + 5 logic máy chủ + 5 luật bảo mật (trên Firestore Emulator), đóng gói Android / iOS / web không lỗi, chạy thử 25 bước qua mọi màn hình bằng trình duyệt cỡ điện thoại (không có lỗi console), chạy thử ghép 2 máy qua máy chủ thật (emulator).

**Lỗi phát hiện và đã sửa:**

| Lỗi | Ảnh hưởng | Đã sửa |
|---|---|---|
| Tỷ lệ uống thuốc tính cả những ngày trước khi thêm thuốc | Gợi ý sai "bố hay quên thuốc 39 lần" | Ghi ngày thêm thuốc, chỉ tính từ ngày đó; câu chữ nhẹ hơn ("quên 2 lần trong 7 ngày") |
| Quét đơn thuốc thêm trùng thuốc đã có | Bố mẹ bị nhắc uống gấp đôi ("4 viên") | Nhận ra thuốc đã có (kể cả viết hơi khác: Amlodipin / Amlodipine), cập nhật thay vì thêm |
| Mở thẳng trang Quét đơn / Thêm lịch khám khi dữ liệu chưa tải | Nút bị khóa, không chọn được người | Chọn người lúc vẽ màn hình |
| Hộp thoại xác nhận không hiện trên bản web | Không xóa được thuốc, không thấy báo lỗi | Hộp thoại vẽ ngay trong app, chạy ở mọi nơi |
| Xóa người nhận cảnh báo không hỏi lại | Dễ bấm nhầm | Hỏi lại trước khi xóa |
| Gia đình mới tạo bị mất dữ liệu khi nối máy chủ; cấu hình Firebase không vào app | Mất dữ liệu, không đồng bộ | Gửi trước rồi mới nghe máy chủ; đọc đúng biến `EXPO_PUBLIC_*` |
| Link hỏng / đường dẫn lạ | Màn hình lỗi | Tự quay về trang đầu |

**Rà độ dễ dùng (mọi lứa tuổi, mọi trình độ):**

- Bỏ từ kỹ thuật trên màn hình ("chưa nối máy chủ" → không hiện; "AI đọc được" → "Máy đọc được").
- Nút bấm cao 44–72 điểm, chữ màn hình bố mẹ 18–30, mỗi màn hình bố mẹ chỉ một việc chính.
- Không có số điện thoại thì không hiện nút xám bấm không được; thay bằng "Thêm số điện thoại của bố để gọi nhanh".
- Gợi ý câu hỏi và dòng chưa chắc trên đơn thuốc đều ghi rõ lý do, để người dùng tự kiểm tra, không phải tin máy.
- Các việc không hoàn tác được (xóa thuốc, xóa người, xóa dữ liệu) đều hỏi lại.

**Nên làm thêm (chưa làm, cần Lan chốt):** chữ to hơn cho màn hình của con khi con cũng lớn tuổi (tùy chọn cỡ chữ); hướng dẫn lần đầu 3 bước cho bố mẹ.

## Máy chủ đồng bộ

Cấu trúc:

| File | Việc |
|---|---|
| `src/domain/syncdiff.ts` | Phần thuần: tính cần ghi gì lên máy chủ, gộp dữ liệu máy chủ về máy |
| `src/services/sync.ts` | Giao diện `FamilySync` |
| `src/services/firebaseSync.ts` | Cài `FamilySync` bằng Firebase (Auth ẩn danh, Firestore): đồng bộ, xin vào gia đình, đồng ý / từ chối |
| `src/services/push.ts`, `src/domain/pushRules.ts` | Máy bố mẹ tự gửi thông báo cho con qua Expo Push |
| `src/services/background.native.ts`, `src/services/checkAndAlert.ts`, `src/domain/background.ts` | Chạy nền trên máy bố mẹ: còn sống + pin, trễ thuốc, chưa điểm danh |
| `src/services/syncEngine.ts` | Nối kho dữ liệu của app với máy chủ |
| `src/services/memorySync.ts` | Máy chủ giả trong bộ nhớ, dùng cho kiểm thử |
| `firestore.rules` | Luật bảo mật: chỉ người trong gia đình đọc/ghi được; chỉ thêm được máy đã xin vào và được đồng ý |
| `functions/` | (Để dành, gói Blaze) Cloud Functions kiểm tra cảnh báo định kỳ |

Các bước chạy thật (gói miễn phí Spark):

1. Tạo dự án ở [Firebase console](https://console.firebase.google.com), giữ gói **Spark** (miễn phí, không cần thẻ).
2. Bật **Authentication › Sign-in method › Anonymous** và **Email/Password**, tạo **Firestore** (khu vực `asia-southeast1`).
3. Thêm **Web app**, chép cấu hình vào file `.env` (mẫu ở `.env.example`); khi build bằng EAS thì thêm các biến này bằng `eas env:create` (xem mục *Cài lên điện thoại thật*).
4. Đưa luật bảo mật lên:

   ```bash
   npx firebase-tools login
   ```

   ```bash
   npx firebase-tools use --add
   ```

   ```bash
   npx firebase-tools deploy --only firestore
   ```

5. Thông báo đẩy cho con: `npx eas-cli@latest init` (thêm mã dự án vào `app.json`), rồi dùng bản cài (không chạy trong Expo Go).

Cloud Functions trong `functions/` (gói Blaze) để dành cho khi cần cảnh báo đúng giờ hơn; luồng ghép máy hiện tại không cần chúng.

## Kiểm tra

```bash
npm test            # 66 bài kiểm thử: lịch thuốc, cảnh báo, xưng hô, mã kết nối, đồng bộ hai máy, đọc đơn thuốc, tóm tắt buổi khám, múi giờ
npm --prefix functions test         # 5 bài kiểm thử logic máy chủ
npm --prefix functions run test:rules   # 13 bài kiểm thử luật bảo mật (cần Java, chạy trên Firestore Emulator)
npm run e2e         # chạy thử 37 bước như người dùng trên trang giống Artifact
npm run e2e:sync    # chạy thử nhiều máy (con, bố, máy lạ, máy mới) 17 bước qua Firebase Emulator (chạy emulator auth,firestore trước)
npm run typecheck   # kiểm tra kiểu TypeScript
npx expo lint
```

## Cấu trúc

```
src/
  app/                 Màn hình (Expo Router)
    onboarding/        Chọn vai trò, con thêm bố mẹ, bố mẹ nhập mã, cấp quyền
    parent/            Màn hình bố mẹ: trang chủ, nhắc thuốc, hỏi thăm, huyết áp, SOS
    child/             Màn hình con: trang chủ, thuốc, đi khám, gia đình, cài đặt
  domain/              Logic thuần, có kiểm thử: lịch thuốc, cảnh báo, xưng hô, mã kết nối
  services/            Thông báo, đọc to, gọi điện / SMS / vị trí, đồng bộ (chưa làm)
  state/store.tsx      Kho dữ liệu (đang lưu trên máy bằng AsyncStorage)
  components/ui.tsx    Nút, thẻ, nút giữ SOS, bộ tăng giảm số...
design/                22 màn hình thiết kế (.dc.html) và canvas.json
```

## Lưu ý

- An Tâm chỉ giúp nhắc lịch, không thay thế tư vấn của bác sĩ, dược sĩ. Mức huyết áp trong app là ngưỡng để báo cho con, không phải chẩn đoán.
- App lưu đơn thuốc, triệu chứng và huyết áp, tức là dữ liệu sức khỏe. Trước khi phát hành, nên hỏi ý kiến luật sư về các quy định bảo vệ dữ liệu cá nhân tại Việt Nam, đặc biệt khi bắt đầu lưu dữ liệu lên máy chủ.
- Một số dòng máy Android (Xiaomi, Oppo, Vivo...) hay tự tắt app chạy nền. Màn hình cấp quyền có hướng dẫn, nhưng cần thử trên máy thật.
