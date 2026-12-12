# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## 1. Giới thiệu
Trang cổng thông tin hệ thống bài tập Lập trình Web chia bố cục 4 vùng rõ rệt bằng `grid-template-areas` (thay thế hoàn toàn thẻ `<frameset>` cũ) và hỗ trợ đáp ứng trên thiết bị di động bằng `@media`.

## 2. Cấu trúc thư mục
```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    └── Qcao02.gif
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex21/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Thu nhỏ bề rộng trình duyệt xuống dưới `768px` để kiểm tra bố cục tự động gộp về 1 cột.

## 4. Công nghệ & Thông số kỹ thuật
- **Bố cục CSS Grid Areas:** Khai báo `grid-template-areas: "banner banner banner" "menu main qc"` với cột trái `200px`, cột giữa `1fr` và cột phải quảng cáo `180px`.
- **Vùng Banner (`grid-area: banner`):** Kéo dài suốt 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, logo `images/LogoTT.gif` và tiêu đề *"Hệ thống bài tập Lập trình Web"*.
- **Vùng Menu (`grid-area: menu`):** Rộng `200px`, nền chuyển sắc `#C62828 -> #8E0000` gồm 4 mục liên kết bài tập.
- **Vùng Nội dung (`grid-area: main`) & Quảng cáo (`grid-area: qc`):** Trình bày bài tập HTML cơ bản kèm thanh chủ đề và cột ảnh quảng cáo `Qcao01.gif`, `Qcao02.gif`.
- **Responsive (`@media`):** Tự động chuyển bố cục 4 vùng xếp dọc thành 1 cột trên màn hình nhỏ.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
