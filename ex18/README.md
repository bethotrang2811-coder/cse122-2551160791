# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## 1. Giới thiệu
Trang bài viết ẩm thực trình bày chuyên đề “Bông điên điển – Món ngon mùa nước nổi” với bố cục 2 cột bất đối xứng (`2fr 1fr`), chữ cái đầu rơi (Drop Cap) cho đoạn văn đầu tiên và hộp phụ `<aside>` liệt kê 7 đặc sản miền Nam chia thành 2 cột.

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
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<article>`, `<header>`, `<h1>` lồng `<span>` phụ đề, `<div class="cot-bai">`, `<figure>` và `<aside>`.
- **CSS3:**
  - Tiêu đề chính `h1` cỡ `30px` màu `#E65100`, phần phụ đề `h1 span` hiển thị dạng khối (`display: block`) cỡ `0.6em`, `font-weight: 400`.
  - Khung bài báo `.cot-bai` dùng CSS Grid `grid-template-columns: 2fr 1fr; gap: 24px;`, ảnh bên phải bo góc `8px`.
  - Chữ cái đầu rơi `.cot-bai p:first-of-type::first-letter` phóng to `3rem`, màu `#E65100`, chỉ áp dụng cho đoạn văn đầu tiên nhờ `:first-of-type`.
  - Hộp `<aside>` có viền `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng và danh sách `<ul>` chia 2 cột bằng `columns: 2`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
