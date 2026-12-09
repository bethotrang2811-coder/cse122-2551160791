# Bài 12: Ứng dụng In lịch tờ theo Ngày - Tháng - Năm

## 1. Giới thiệu
Ứng dụng web mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu theo Ngày - Tháng - Năm. Khi người dùng nhập ngày hợp lệ và bấm **In lịch**, ứng dụng tự động tính chính xác thứ trong tuần bằng `new Date()` và `Intl.DateTimeFormat('vi-VN')`, đồng thời cập nhật lời chào theo giờ thực tế mà không tải lại trang.

## 2. Cấu trúc thư mục
```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── demo.png
```

## 3. Cách chạy dự án
1. Mở thư mục `ex12` bằng Visual Studio Code.
2. Mở trực tiếp tệp `ex12/index.html` trên trình duyệt, hoặc bấm chuột phải vào `index.html` và chọn **Open with Live Server**.
3. Nhập Ngày, Tháng, Năm bất kỳ và nhấn **In lịch** để kiểm tra kết quả.

## 4. Thông số thiết kế
- **Nền trang & khung chính:** Ảnh nền `images/Nen.gif`, khung rộng tối đa `420px`, nền `rgba(255, 255, 255, 0.94)`, bo góc `10px`, có đổ bóng.
- **Tờ lịch bloc:** Viền `1px solid #CCCCCC`, nền `#FFFFFF`; gồm 4 dòng căn giữa:
  - Năm: màu `#C62828`, cỡ `14px`.
  - Tháng: màu `#1565C0`, cỡ `18px`.
  - Số ngày: màu `#C62828`, cỡ `52px`, in đậm.
  - Thứ trong tuần: màu `#1565C0`, cỡ `18px`.
- **Lời chào theo giờ thực tế:** Màu `#C62828`, cỡ `17px`, in nghiêng (`< 12h`: *Chào buổi sáng!*, `12h–17h`: *Chào buổi chiều!*, `>= 18h`: *Chào buổi tối!*).
- **Biểu mẫu tra cứu:** Viền `2px solid #1565C0`, bo góc `8px`, bố cục Flexbox căn giữa, có kiểm tra ngày không tồn tại (ví dụ `30/02`).
- **Tối ưu giao diện:** Khai báo CSS variables trong `:root`, hỗ trợ `:hover`, `:focus-visible` và responsive trên màn hình nhỏ.

## 5. Ảnh demo
![Giao diện Bài 12](images/demo.png)

## 6. Thông tin sinh viên
- **Họ và tên:** Từ Thị Trà My
- **Mã sinh viên:** 2551160791
- **Môn học:** CSE122 - Nền tảng phát triển Web
- **Trường:** Trường Đại học Thủy lợi
