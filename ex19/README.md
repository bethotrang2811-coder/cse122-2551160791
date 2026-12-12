# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## 1. Giới thiệu
Trang web giới thiệu thắng cảnh đồi cát Mũi Né – Bình Thuận sử dụng CSS Grid bố cục 2 cột ảnh trái (`300px`) – nội dung phải (`1fr`), tiêu đề màu vàng đồng đổ bóng kép (`text-shadow`), khung văn bản viền nét đứt màu cam và làm nổi bật các từ khóa địa danh.

## 2. Cấu trúc thư mục
```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── muine.jpg
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex19/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<article>`, `<figure>` hiển thị ảnh `images/muine.jpg`, `<section>`, `<h1>` và `<strong class="tu-khoa">` nhấn mạnh các từ khóa địa danh (**Phan Thiết**, **Hòn Rơm**).
- **CSS3:**
  - Bố cục lưới 2 cột `display: grid; grid-template-columns: 300px 1fr; gap: 28px;`.
  - Ảnh cột trái bo góc `8px` và đổ bóng `box-shadow`.
  - Tiêu đề màu vàng đồng `#C9A227`, cỡ `28px`, hiệu ứng bóng đổ kép `text-shadow`.
  - Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc `8px`, hỗ trợ responsive và chế độ tối `@media (prefers-color-scheme: dark)`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
