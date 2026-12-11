"use strict";

const formDangKy = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanMatKhauInput = document.getElementById("xac-nhan-mat-khau");
const thongBaoChungEl = document.getElementById("thong-bao-chung");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function capNhatTrangThaiTruong(inputEl, tbId, hopLe, thongBao) {
  const tbEl = document.getElementById(tbId);
  if (!tbEl) {
    return hopLe;
  }

  inputEl.classList.remove("loi", "ok");
  tbEl.classList.remove("loi", "ok");

  if (hopLe) {
    inputEl.classList.add("ok");
    inputEl.setAttribute("aria-invalid", "false");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
  } else {
    inputEl.classList.add("loi");
    inputEl.setAttribute("aria-invalid", "true");
    tbEl.classList.add("loi");
    tbEl.textContent = `✗ ${thongBao}`;
  }

  return hopLe;
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();

  if (giaTri === "") {
    return capNhatTrangThaiTruong(hoTenInput, "tb-ho-ten", false, "Họ và tên không được để trống");
  }

  if (giaTri.length < 2) {
    return capNhatTrangThaiTruong(hoTenInput, "tb-ho-ten", false, "Họ và tên phải có ít nhất 2 ký tự");
  }

  return capNhatTrangThaiTruong(hoTenInput, "tb-ho-ten", true, "");
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();

  if (giaTri === "") {
    return capNhatTrangThaiTruong(emailInput, "tb-email", false, "Email không được để trống");
  }

  if (!giaTri.includes("@")) {
    return capNhatTrangThaiTruong(emailInput, "tb-email", false, "Email không hợp lệ (thiếu ký tự @)");
  }

  const phanSauAt = giaTri.split("@")[1] || "";
  if (phanSauAt === "" || !phanSauAt.includes(".") || phanSauAt.endsWith(".")) {
    return capNhatTrangThaiTruong(emailInput, "tb-email", false, "Email không hợp lệ (thiếu tên miền)");
  }

  if (!EMAIL_REGEX.test(giaTri)) {
    return capNhatTrangThaiTruong(emailInput, "tb-email", false, "Email không đúng định dạng chuẩn");
  }

  return capNhatTrangThaiTruong(emailInput, "tb-email", true, "");
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;

  if (giaTri === "") {
    return capNhatTrangThaiTruong(matKhauInput, "tb-mat-khau", false, "Mật khẩu không được để trống");
  }

  if (giaTri.length < 6) {
    return capNhatTrangThaiTruong(matKhauInput, "tb-mat-khau", false, "Mật khẩu phải có ít nhất 6 ký tự");
  }

  return capNhatTrangThaiTruong(matKhauInput, "tb-mat-khau", true, "");
}

function kiemTraXacNhanMatKhau() {
  const giaTri = xacNhanMatKhauInput.value;
  const matKhauGoc = matKhauInput.value;

  if (giaTri === "") {
    return capNhatTrangThaiTruong(
      xacNhanMatKhauInput,
      "tb-xac-nhan-mat-khau",
      false,
      "Xác nhận mật khẩu không được để trống"
    );
  }

  if (giaTri !== matKhauGoc) {
    return capNhatTrangThaiTruong(
      xacNhanMatKhauInput,
      "tb-xac-nhan-mat-khau",
      false,
      "Mật khẩu nhập lại không khớp"
    );
  }

  return capNhatTrangThaiTruong(xacNhanMatKhauInput, "tb-xac-nhan-mat-khau", true, "");
}

function anThongBaoChung() {
  thongBaoChungEl.classList.remove("hien");
  thongBaoChungEl.textContent = "";
}

hoTenInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraHoTen();
});

emailInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraEmail();
});

matKhauInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraMatKhau();
  if (xacNhanMatKhauInput.value !== "" || xacNhanMatKhauInput.classList.contains("loi") || xacNhanMatKhauInput.classList.contains("ok")) {
    kiemTraXacNhanMatKhau();
  }
});

xacNhanMatKhauInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraXacNhanMatKhau();
});

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();

  const hoTenHopLe = kiemTraHoTen();
  const emailHopLe = kiemTraEmail();
  const matKhauHopLe = kiemTraMatKhau();
  const xacNhanHopLe = kiemTraXacNhanMatKhau();

  if (!hoTenHopLe) {
    anThongBaoChung();
    hoTenInput.focus();
    return;
  }

  if (!emailHopLe) {
    anThongBaoChung();
    emailInput.focus();
    return;
  }

  if (!matKhauHopLe) {
    anThongBaoChung();
    matKhauInput.focus();
    return;
  }

  if (!xacNhanHopLe) {
    anThongBaoChung();
    xacNhanMatKhauInput.focus();
    return;
  }

  thongBaoChungEl.textContent = `✓ Đăng ký thành công cho tài khoản ${hoTenInput.value.trim()} (${emailInput.value.trim()})!`;
  thongBaoChungEl.classList.add("hien");
});
