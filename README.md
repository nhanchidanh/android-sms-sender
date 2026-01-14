# Android SMS Sender

## Mô tả

Đây là một ứng dụng React Native được xây dựng bằng Expo, cho phép gửi SMS ngầm (ẩn) trên thiết bị Android. Ứng dụng sử dụng thư viện `expo-android-sms-sender` để thực hiện chức năng gửi tin nhắn mà không cần hiển thị giao diện người dùng.

## Tính năng

- Gửi SMS tự động và ngầm
- Hỗ trợ Android
- Dễ dàng tích hợp vào các dự án React Native khác

## Yêu cầu hệ thống

- Node.js (phiên bản 14 trở lên)
- Expo CLI
- Android Studio (để chạy trên thiết bị Android)
- Thiết bị Android với quyền SEND_SMS

## Cài đặt

1. Clone repository này về máy:

   ```
   git clone https://github.com/your-username/android-sms-sender.git
   cd android-sms-sender
   ```

2. Cài đặt các dependencies:
   ```
   npm install
   ```

## Chạy ứng dụng

1. Khởi động Expo development server:

   ```
   npm start
   ```

2. Chạy trên Android:
   ```
   npm run android
   ```
   Hoặc sử dụng Expo Go app trên thiết bị Android để scan QR code.

## Build và phát hành

Để build APK cho Android:

```
expo build:android
```

## Cấu trúc dự án

- `App.js`: Component chính của ứng dụng
- `android/`: Cấu hình Android
- `ios/`: Cấu hình iOS (chưa được triển khai)
- `package.json`: Dependencies và scripts
- `app.json`: Cấu hình Expo

## Lưu ý

- Ứng dụng này chỉ hoạt động trên Android do sử dụng API SMS của Android.
- Đảm bảo thiết bị Android đã cấp quyền SEND_SMS cho ứng dụng.
- Sử dụng có trách nhiệm và tuân thủ pháp luật về việc gửi SMS.

## Công nghệ sử dụng

- React Native
- Expo
- expo-android-sms-sender

## Giấy phép

[Thêm giấy phép nếu có, ví dụ: MIT]

## Liên hệ

Nếu bạn có câu hỏi hoặc góp ý, vui lòng tạo issue trên GitHub hoặc liên hệ qua email: nhanchidanh@gmail.com
