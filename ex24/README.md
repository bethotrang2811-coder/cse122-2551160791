# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## 1. Giới thiệu
Trang web xây dựng bảng giá khóa học gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) hoàn toàn bằng CSS thuần (không nạp Bootstrap), áp dụng lưới 3 cột CSS Grid, Flexbox căn đều chiều cao thẻ và kỹ thuật làm nổi bật gói phổ biến ở giữa.

## 2. Cấu trúc thư mục
```text
ex24/
├── index.html
├── README.md
└── css/
    └── style.css
```

## 3. Cách chạy dự án
1. Giải nén thư mục `ex24/` vào thư mục gốc `cse122-2551160791/`.
2. Mở tệp `ex24/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server** trong Visual Studio Code.
3. Rê chuột lên từng thẻ gói dịch vụ để xem hiệu ứng chuyển động mượt và thu nhỏ trình duyệt xuống `<= 768px` để kiểm tra giao diện 1 cột trên thiết bị di động.

## 4. Công nghệ & Thông số kỹ thuật
- **Lưới 3 cột:** Dùng `display: grid; grid-template-columns: repeat(3, 1fr);` (không dùng ảnh ngoài, không nạp Bootstrap).
- **Làm nổi bật gói giữa (`.plan.hot`):** Viền `2px solid #4f46e5`, nâng thẻ bằng `transform: translateY(-10px)`, đổ bóng `rgba(79, 70, 229, 0.22)` và nút *"Đăng ký ngay"* nền `#4f46e5` chữ trắng.
- **Nội dung 3 gói:**
  - **Starter (CƠ BẢN):** `0 đ` — 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email, nút *"Bắt đầu"*.
  - **Pro (PHỔ BIẾN NHẤT):** `499 k/tháng` — 30 bài HTML/CSS/JS, Bootstrap 6, Chấm bài + phản hồi, Hỗ trợ 1-1, nút *"Đăng ký ngay"*.
  - **Team (NÂNG CAO):** `1.2 tr/tháng` — Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng, nút *"Liên hệ"*.
- **Căn bằng chiều cao thẻ:** Dùng Flexbox dọc (`flex-direction: column`) kết hợp `flex: 1` cho danh sách quyền lợi giúp 3 nút hành động nằm thẳng hàng ở đáy.
- **Responsive (`@media (max-width: 768px)`):** Chuyển lưới về 1 cột và bỏ `translateY` của gói Pro.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
