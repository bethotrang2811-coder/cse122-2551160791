# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả
Trang web minh họa kỹ thuật chuyển đổi giao diện **Sáng / Tối (Light / Dark Mode)** sử dụng biến CSS (`CSS Custom Properties`) kết hợp JavaScript để bật/tắt trạng thái và lưu tùy chọn người dùng bằng `localStorage`.

## Đặc tả kỹ thuật
- **Hệ thống biến màu (`:root` và `body.toi`):**
  - Chế độ Sáng: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
  - Chế độ Tối: `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Nút gạt (`.cong-gat`):** Kích thước `64px × 32px`, bo tròn hình viên thuốc, hiệu ứng trượt chấm tròn mượt mà `0.35s ease`.
- **Tính năng JavaScript:**
  - Bật/tắt class `.toi` trên thẻ `<body>`.
  - Cập nhật thuộc tính `aria-checked` và dòng trạng thái giao diện theo thời gian thực.
  - Tự động ghi nhớ chế độ đã chọn vào `localStorage`.

## Cách chạy
Mở tệp `index.html` trực tiếp trên trình duyệt hoặc chạy thông qua **Live Server** trong VS Code.
```[cite: 2, 3, 4, 5]
