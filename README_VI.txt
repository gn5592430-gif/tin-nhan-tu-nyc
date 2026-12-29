TIN NHẮN TỪ NYC 🖤 — BỘ KHUNG ANDROID
====================================

Tên ứng dụng : Tin Nhắn Từ NYC 🖤
Package ID   : com.tai.nycchatgame
Công nghệ    : Capacitor 8 + Android WebView
Web assets   : www/index.html

ĐÃ CHUẨN BỊ
-----------
- Đưa file HTML gốc vào www/index.html.
- Cấu hình Capacitor với đúng tên và Package ID.
- Script prepare-web.mjs thay Tailwind CDN bằng CSS build cục bộ.
- Script prepare-web.mjs thay Three.js CDN bằng thư viện Three.js r128 cục bộ.
- Bỏ liên kết Google Fonts từ xa để game không phụ thuộc mạng; dùng font hệ thống dự phòng.
- Icon cinematic PNG nằm trong assets/app-icon-1024.png.

LƯU Ý QUAN TRỌNG
----------------
Đây là BỘ KHUNG DỰ ÁN, chưa phải APK/AAB và chưa phải bản phát hành.
Chưa thể xác nhận game chạy offline hoàn toàn cho đến khi kiểm thử trên thiết bị.
Cần rà soát âm thanh, hình ảnh, mọi URL ngoài, lưu tiến trình và thao tác Back.
HTML gốc hiện lưu danh sách ending đã mở khóa bằng LocalStorage; chưa khẳng định
đã lưu toàn bộ trạng thái giữa từng đoạn hội thoại.

CÁCH TIẾP TỤC TRÊN MÁY CÓ MÔI TRƯỜNG BUILD
-----------------------------------------
1. Giải nén thư mục dự án.
2. Cài Node.js tương thích Capacitor 8 và Android SDK/Android Studio.
3. Mở terminal tại thư mục dự án, chạy:

   npm install
   npm run prepare:web
   npx cap add android
   npx cap sync android
   npx cap open android

4. Trong Android Studio, cài Android SDK cần thiết, chạy thử trên điện thoại.
5. Chỉ sau khi kiểm thử mới tạo signed Android App Bundle (.aab).

TRÊN ĐIỆN THOẠI ANDROID
-----------------------
Có thể dùng Termux/IDE Android để thử quy trình, nhưng build Android native cần
Android SDK, Gradle, JDK và dung lượng lớn. Một số điện thoại không đủ tài nguyên.
Nếu build trực tiếp trên điện thoại gặp lỗi, dùng dịch vụ build cloud hoặc máy tính
là phương án ổn định hơn. Không gửi keystore hoặc mật khẩu ký ứng dụng cho người khác.

TÀI LIỆU CHÍNH THỨC
-------------------
https://capacitorjs.com/docs/getting-started
https://capacitorjs.com/docs/android

BUILD THỬ KHÔNG CẦN MÁY TÍNH (GITHUB ACTIONS)
---------------------------------------------
Trong ZIP có sẵn .github/workflows/android-build.yml.
Sau khi đưa toàn bộ thư mục dự án lên một GitHub repository:
- Mở tab Actions.
- Chọn workflow "Build Android test APK".
- Nhấn Run workflow.
- Khi hoàn tất, mở lần chạy đó và tải artifact
  "Tin-Nhan-Tu-NYC-debug-apk" để lấy APK thử nghiệm.

Đây là APK debug để cài thử, KHÔNG phải AAB đã ký để phát hành Google Play.
Muốn phát hành cần tạo keystore riêng, giữ bí mật, cấu hình ký release và xuất AAB.
