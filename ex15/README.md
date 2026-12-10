# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu
Ứng dụng web mô phỏng máy tính bỏ túi hoạt động thực tế với màn hình hiển thị hai dòng (biểu thức đang nhập và kết quả cỡ lớn), bàn phím lưới 4 cột × 5 hàng và bộ phân tích biểu thức toán học an toàn không sử dụng `eval()`.

## 2. Cấu trúc thư mục
```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex15/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Thao tác bấm phím trên giao diện hoặc nhập trực tiếp từ bàn phím máy tính (`0-9`, `+`, `-`, `*`, `/`, `%`, `(`, `)`, `Enter`, `Backspace`, `Esc`).

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<section>`, `<button type="button">` cùng thuộc tính `aria-label`, `aria-live="polite"` hỗ trợ trình đọc màn hình; không sử dụng tài nguyên ảnh ngoài.
- **CSS3:** Quản lý bảng màu qua biến `:root` (vỏ máy `#111827` rộng `320px` bo góc `16px`, màn hình `#022c22` chữ `#4ade80` phông `monospace`, phím số `#25313f`, phím phép tính `#0d6efd`, phím `C` `#dc2626`, phím `=` `#16a34a`), lưới bàn phím `repeat(4, 1fr)` với nút `0` kéo dài 2 cột (`grid-column: span 2`), hỗ trợ `:hover`, `:active`, `:focus-visible`, responsive và `@media (prefers-color-scheme: dark)`.
- **JavaScript:** Lắng nghe sự kiện bằng Event Delegation trên `.ban-phim` kết hợp phím tắt bàn phím, phân tích và tính giá trị biểu thức toán học an toàn qua thuật toán Shunting-Yard (RPN) hỗ trợ thứ tự ưu tiên phép tính, dấu ngoặc, phần trăm, số âm và kiểm tra lỗi chia cho `0`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
