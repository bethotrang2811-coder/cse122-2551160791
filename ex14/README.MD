# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## 1. Giới thiệu
Trang chuyên đề giới thiệu 6 kỳ quan thiên nhiên nổi bật của Việt Nam được trình bày theo bố cục lưới thẻ 3 cột × 2 hàng, kết xuất động từ mảng đối tượng JavaScript kết hợp CSS Grid, bảng màu xanh lá – vàng tươi và đường viền nhấn dưới chân mỗi ảnh.

## 2. Cấu trúc thư mục
```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── demo.png
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex14/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Quan sát danh sách 6 kỳ quan hiển thị dạng lưới 3×2 trên màn hình máy tính và thu nhỏ cửa sổ để kiểm tra responsive trên thiết bị di động.

## 4. Thông số thiết kế & Công nghệ sử dụng
- **HTML5 ngữ nghĩa:** Sử dụng thẻ `<header>`, `<main>`, `<article>` và khai báo đầy đủ thuộc tính `width`, `height` tương ứng tỉ lệ ảnh gốc cùng `loading`, `decoding="async"` cho toàn bộ 6 thẻ `<img>` nhằm tránh hiện tượng giật bố cục (CLS).
- **CSS3:** Quản lý bảng màu qua biến `:root` (`#2E7D32`, `#FFEB3B`, `#1b5e20`, `#e0e6df`), dựng lưới CSS Grid `repeat(3, 1fr)` với khoảng cách `gap: 18px`, ảnh cao `150px` (`aspect-ratio: 16 / 10`, `object-fit: cover`, viền đáy `3px solid #2E7D32`), hỗ trợ hiệu ứng `:hover`, `:focus-visible`, responsive (2 cột và 1 cột) cùng chế độ tối `@media (prefers-color-scheme: dark)`.
- **JavaScript:** Lưu trữ dữ liệu 6 danh thắng trong mảng đối tượng `danhSachKyQuan` và kết xuất vào `.luoi-ky-quan` bằng `DocumentFragment`.

## 5. Ảnh demo
![Giao diện Bài 14](images/demo.png)

## 6. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
