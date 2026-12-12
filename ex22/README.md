# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## 1. Giới thiệu
Trang web minh họa kỹ thuật chuyển đổi giao diện Sáng / Tối (Light / Dark Theme) bằng hệ thống biến CSS (`:root` và `body.toi`), kết hợp nút gạt tương tác bằng JavaScript, hiệu ứng chuyển màu mượt `transition` và lưu lựa chọn người dùng qua `localStorage`.

## 2. Cấu trúc thư mục
```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 3. Cách chạy dự án
1. Giải nén thư mục `ex22/` vào thư mục gốc `cse122-2551160791/`.
2. Mở tệp `ex22/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server** trong Visual Studio Code.
3. Nhấn vào nút gạt ở góc trên bên phải để chuyển qua lại giữa chế độ Sáng và Tối.

## 4. Công nghệ & Thông số kỹ thuật
- **Biến màu chế độ Sáng (`:root`):** `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- **Biến màu chế độ Tối (`body.toi`):** `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu trang (`.thanh-dau`):** Tiêu đề *"Chế độ Tối / Sáng"* bên trái và nút gạt hình viên thuốc `.cong-gat` (`64px × 32px`) có chấm tròn trắng trượt mượt.
- **JavaScript (`js/script.js`):** Thêm/bỏ class `.toi` trên thẻ `<body>`, cập nhật trạng thái hiển thị và lưu tự động bằng `localStorage`.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
