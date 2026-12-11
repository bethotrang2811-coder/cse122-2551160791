# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu
Ứng dụng web quản lý danh sách việc cần làm (To-do List) cho phép thêm công việc mới bằng nút bấm hoặc phím `Enter`, đánh dấu hoàn thành hoặc chưa hoàn thành, xóa công việc và tự động cập nhật bộ đếm số việc chưa hoàn thành theo thời gian thực.

## 2. Cấu trúc thư mục
```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex16/index.html` trực tiếp trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.

## 4. Công nghệ & Thông số kỹ thuật
- **HTML5 ngữ nghĩa:** Sử dụng `<main>`, `<article class="ung-dung">`, `<header>`, `<form class="thanh-nhap">`, `<ul>`, `<footer class="chan-trang">` kèm thuộc tính `aria-live="polite"`, `role="checkbox"`.
- **CSS3:** Quản lý bảng màu qua biến `:root` (`#6d28d9`, `#ede9fe`, `#fde2e2`, `#b91c1c`, `#9ca3af`), trạng thái `li.done` tô tím ô vuông và gạch ngang chữ, hỗ trợ responsive và dark mode.
- **JavaScript:** Quản lý danh sách công việc bằng mảng đối tượng `danhSachCongViec`, kết xuất DOM qua `DocumentFragment`, xử lý sự kiện bằng Event Delegation trên `<ul>` và cập nhật thống kê `"Còn X việc chưa hoàn thành"`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
