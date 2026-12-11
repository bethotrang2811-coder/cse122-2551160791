# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## 1. Giới thiệu
Trang biểu mẫu “Đăng ký tài khoản” thực hiện kiểm tra hợp lệ dữ liệu phía trình duyệt (Client-side Validation) theo thời gian thực khi người dùng nhập liệu (`input`) và khi gửi biểu mẫu (`submit`), kèm phản hồi trực quan qua màu viền và thông báo chi tiết dưới từng trường.

## 2. Cấu trúc thư mục
```text
ex17/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex17/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Nhập dữ liệu vào 4 trường (Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu) hoặc bấm nút **Đăng ký** để quan sát trạng thái kiểm tra hợp lệ và báo lỗi trực tiếp.

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<form class="the-dk" novalidate>`, `<header>`, `<label>`, `<input>`, `<div class="tb" aria-live="polite">` và `<button type="submit">`; không sử dụng tài nguyên ảnh ngoài.
- **CSS3:** Quản lý bảng màu qua biến `:root` (nền trang `#fff7ed`, khung biểu mẫu rộng `560px` nền `#ffffff` viền `#fed7aa` bo góc `12px`, nút đăng ký nền `#c2410c` chữ `#ffffff` bo góc `8px`), trạng thái lỗi `input.loi` / `div.tb.loi` (`#dc2626`, `#fef2f2`), trạng thái hợp lệ `input.ok` / `div.tb.ok` (`#16a34a`), hỗ trợ responsive và chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript:** Kiểm tra đồng thời qua sự kiện `input` và `submit` với biểu thức chính quy Email, ràng buộc độ dài Họ tên (tối thiểu 2 ký tự), Mật khẩu (tối thiểu 6 ký tự) và đối chiếu khớp chính xác Xác nhận mật khẩu.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
