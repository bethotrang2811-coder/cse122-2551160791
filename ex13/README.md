# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## 1. Giới thiệu
Ứng dụng web hiển thị đồng hồ số điện tử LED 7 thanh theo thời gian thực (`hh:mm:ss`) sử dụng bộ ảnh chữ số `00.gif` đến `09.gif` và dấu hai chấm nhấp nháy `haicham.gif` trên nền đen `#000000`, kết hợp hiển thị lời chào tự động theo giờ hệ thống.

## 2. Cấu trúc thư mục
```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif ... 09.gif
    ├── haicham.gif
    └── demo.png
```

## 3. Cách chạy dự án
1. Mở thư mục dự án trong Visual Studio Code.
2. Mở trực tiếp tệp `ex13/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Quan sát đồng hồ tự cập nhật mỗi giây và lời chào thay đổi theo khung giờ thực tế.

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Dùng `<header>`, `<main>`, `<section>`, khai báo đầy đủ `width`, `height`, `loading="eager"`, `decoding="async"` cho các thẻ `<img>` để tránh nhảy bố cục (CLS).
- **CSS3:** Khai báo bảng màu và font bằng CSS variables (`:root`), hỗ trợ `:hover`, `:focus-visible`, responsive cho màn hình nhỏ và chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript:** Tách chữ số hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10`, tự động cập nhật từng giây qua `setInterval(capNhatDongHo, 1000)` và đổi lời chào theo `new Date().getHours()`.

## 5. Ảnh demo
![Giao diện Bài 13](images/demo.png)

## 6. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
