# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## 1. Giới thiệu
Trang web thử nghiệm trực quan 13 hiệu ứng xử lý ảnh bằng chuẩn CSS3 `filter`, `transform` và SVG `<filter>`, nâng cấp từ kỹ thuật IE Filter cũ.

## 2. Cấu trúc thư mục
```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── hoahong.gif
```

## 3. Cách chạy dự án
1. Mở thư mục dự án `cse122-2551160791` trong Visual Studio Code.
2. Mở tệp `ex20/index.html` trên trình duyệt hoặc bấm chuột phải chọn **Open with Live Server**.
3. Nhấn lần lượt 13 nút hiệu ứng ở thanh điều khiển để quan sát chuyển đổi mượt trên ảnh mẫu.

## 4. Công nghệ & Thông số kỹ thuật
- **Khung trưng bày (`.khung-anh`):** Nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *"Special For You"* in nghiêng ánh kim chuyển sắc bằng `linear-gradient` kết hợp `background-clip: text`.
- **Thanh điều khiển (`.thanh-nut`):** Gồm 13 nút (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`), mặc định chọn `Gray` (`grayscale(1)`) với trạng thái nổi bật `#0d6efd`.
- **Hiệu ứng:** Sử dụng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `url(#song)`), `transform` (`scaleX(-1)`, `scaleY(-1)`), bộ lọc `<svg><filter id="song">` tạo gợn sóng và `transition` mượt.

## 5. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
