const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("nhap-ngay");
const inputThang = document.getElementById("nhap-thang");
const inputNam = document.getElementById("nhap-nam");

const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");

// Cập nhật lời chào theo giờ thực tế của máy tính
function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao.textContent = "Chào buổi chiều!";
  } else {
    loiChao.textContent = "Chào buổi tối!";
  }
}

// Tính thứ trong tuần và in lên tờ lịch
function inLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);

  // Kiểm tra ngày có hợp lệ không (ví dụ tránh 31/02)
  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    alert("Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.");
    return;
  }

  const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const thuText = dinhDangThu.format(date);
  const thuVietHoa = thuText.charAt(0).toUpperCase() + thuText.slice(1);

  hienNam.textContent = nam;
  hienThang.textContent = "Tháng " + thang;
  hienNgay.textContent = ngay;
  hienThu.textContent = thuVietHoa;
}

// Xử lý sự kiện submit biểu mẫu
formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);
  inLich(ngay, thang, nam);
});

// Khởi chạy lần đầu khi mở trang
capNhatLoiChao();
inLich(
  parseInt(inputNgay.value, 10),
  parseInt(inputThang.value, 10),
  parseInt(inputNam.value, 10)
);
