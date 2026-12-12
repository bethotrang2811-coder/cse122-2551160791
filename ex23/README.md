# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Giới thiệu
Trang web xây dựng thư viện 6 bức ảnh danh thắng Việt Nam trên lưới 3 cột hiện đại, áp dụng hiệu ứng phóng to ảnh mượt mà khi rê chuột (`Hover Zoom`) kết hợp lớp phủ chú thích chuyển sắc ở đáy ảnh.

## 2. Cấu trúc thư mục
```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## 3. Cách chạy dự án
1. Giải nén thư mục `ex23/` vào thư mục gốc `cse122-2551160791/`.
2. Mở tệp `ex23/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server** trong Visual Studio Code.
3. Rê chuột lần lượt lên 6 bức ảnh để quan sát hiệu ứng phóng to mượt và lớp phủ tên địa danh.

## 4. Công nghệ & Thông số kỹ thuật
- **Lưới ảnh 3 cột:** Sử dụng CSS Grid `grid-template-columns: repeat(3, 1fr)`, tự động đáp ứng về 2 cột trên máy tính bảng và 1 cột trên điện thoại.
- **Ô ảnh (`.o-anh`):** Bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden`, chứa ảnh `<img>` cao `180px` với `object-fit: cover`.
- **Hiệu ứng Hover Zoom:** Áp dụng `.o-anh:hover img { transform: scale(1.12); }` kèm `transition` mượt.
- **Lớp phủ chú thích (`.lop-phu`):** Định vị bằng `position: absolute` ở đáy mỗi ô ảnh với nền `linear-gradient` chuyển từ trong suốt sang đen mờ.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
