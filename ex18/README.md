# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## 1. Giới thiệu
Trang bài viết ẩm thực "Bông điên điển – Món ngon mùa nước nổi" sử dụng CSS Grid bố cục 2 cột tỷ lệ `2fr 1fr`, hiệu ứng chữ cái đầu rơi (Drop Cap) cho đoạn văn đầu tiên và hộp chuyên đề `<aside>` chia danh sách 7 đặc sản miền Nam thành 2 cột.

## 2. Cấu trúc thư mục
```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex18/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<article>`, `<header>`, `<h1>` chứa `<span>` cho tiêu đề 2 dòng, `<figure>` hiển thị ảnh `images/Diendien.jpg` và `<aside>` chứa danh sách `<ul>` gồm 7 đặc sản miền Nam.
- **CSS3:** Tiêu đề màu `#E65100` cỡ `30px` kết hợp `h1 span`, khung bài báo `.cot-bai` dùng `grid-template-columns: 2fr 1fr`, chữ cái đầu rơi `.cot-bai p:first-of-type::first-letter` cỡ `3rem`, hộp `<aside>` viền `2px solid #2E7D32`, nền `#f4fbf4` chia danh sách 2 cột bằng `columns: 2`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
