const formDk = document.getElementById("form-dk");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const tbChung = document.getElementById("tb-chung");

// Biểu thức chính quy kiểm tra định dạng Email chuẩn
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Cập nhật giao diện phản hồi trực quan cho từng ô nhập
function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
  inputEl.classList.remove("ok", "loi");
  tbEl.classList.remove("ok", "loi");

  if (hopLe) {
    inputEl.classList.add("ok");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.add("loi");
    tbEl.classList.add("loi");
    tbEl.textContent = "✗ " + thongBao;
  }
}

// 1. Kiểm tra Họ và tên (không rỗng, tối thiểu 2 ký tự)
function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (giaTri === "") {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
    return false;
  }
  if (giaTri.length < 2) {
    datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    return false;
  }
  datTrangThai(hoTenInput, tbHoTen, true);
  return true;
}

// 2. Kiểm tra Email bằng biểu thức chính quy
function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (giaTri === "") {
    datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
    return false;
  }
  if (!giaTri.includes("@")) {
    datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    return false;
  }
  const phanTenMien = giaTri.split("@")[1] || "";
  if (!phanTenMien || !phanTenMien.includes(".") || phanTenMien.endsWith(".")) {
    datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }
  if (!EMAIL_REGEX.test(giaTri)) {
    datTrangThai(emailInput, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    return false;
  }
  datTrangThai(emailInput, tbEmail, true);
  return true;
}

// 3. Kiểm tra Mật khẩu (ít nhất 6 ký tự)
function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (giaTri.length === 0) {
    datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu không được để trống");
    return false;
  }
  if (giaTri.length < 6) {
    datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  datTrangThai(matKhauInput, tbMatKhau, true);
  return true;
}

// 4. Kiểm tra Xác nhận mật khẩu (không rỗng và khớp chính xác với Mật khẩu)
function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;
  if (giaTri.length === 0) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng xác nhận lại mật khẩu");
    return false;
  }
  if (giaTri !== matKhauInput.value) {
    datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  datTrangThai(xacNhanInput, tbXacNhan, true);
  return true;
}

// Ẩn thông báo chung khi người dùng tiếp tục chỉnh sửa
function anThongBaoChung() {
  tbChung.classList.remove("hien");
  tbChung.textContent = "";
}

// Lắng nghe sự kiện input để kiểm tra ngay khi người dùng gõ sửa
hoTenInput.addEventListener("input", function () {
  anThongBaoChung();
  kiemTraHoTen();
});

emailInput.addEventListener("input", function () {
  anThongBaoChung();
  kiemTraEmail();
});

matKhauInput.addEventListener("input", function () {
  anThongBaoChung();
  kiemTraMatKhau();
  if (xacNhanInput.value.length > 0 || xacNhanInput.classList.contains("loi") || xacNhanInput.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

xacNhanInput.addEventListener("input", function () {
  anThongBaoChung();
  kiemTraXacNhan();
});

// Kiểm tra toàn bộ 4 trường khi bấm nút Đăng ký
formDk.addEventListener("submit", function (event) {
  event.preventDefault();

  const hopLeHoTen = kiemTraHoTen();
  const hopLeEmail = kiemTraEmail();
  const hopLeMatKhau = kiemTraMatKhau();
  const hopLeXacNhan = kiemTraXacNhan();

  if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
    tbChung.textContent = "✓ Đăng ký tài khoản thành công cho " + hoTenInput.value.trim() + "!";
    tbChung.classList.add("hien");
  } else {
    anThongBaoChung();
  }
});
