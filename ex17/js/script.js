"use strict";

const formDangKy = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const tbTong = document.getElementById("tb-tong");

function baoLoi(input, thongBaoEl, noiDung) {
  input.classList.remove("ok");
  input.classList.add("loi");
  input.setAttribute("aria-invalid", "true");
  thongBaoEl.className = "tb loi";
  thongBaoEl.textContent = noiDung;
  return false;
}

function baoHopLe(input, thongBaoEl) {
  input.classList.remove("loi");
  input.classList.add("ok");
  input.setAttribute("aria-invalid", "false");
  thongBaoEl.className = "tb ok";
  thongBaoEl.textContent = "✓ Hợp lệ";
  return true;
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (!giaTri) {
    return baoLoi(hoTenInput, tbHoTen, "✗ Vui lòng nhập họ và tên");
  }
  if (giaTri.length < 2) {
    return baoLoi(hoTenInput, tbHoTen, "✗ Họ và tên phải có ít nhất 2 ký tự");
  }
  return baoHopLe(hoTenInput, tbHoTen);
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (!giaTri) {
    return baoLoi(emailInput, tbEmail, "✗ Vui lòng nhập địa chỉ email");
  }
  if (!giaTri.includes("@")) {
    return baoLoi(emailInput, tbEmail, "✗ Email không hợp lệ (thiếu ký tự @)");
  }

  const tachEmail = giaTri.split("@");
  if (tachEmail.length !== 2 || !tachEmail[0]) {
    return baoLoi(emailInput, tbEmail, "✗ Email không hợp lệ");
  }
  if (!tachEmail[1] || !tachEmail[1].includes(".")) {
    return baoLoi(emailInput, tbEmail, "✗ Email không hợp lệ (thiếu tên miền)");
  }

  const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!mauEmail.test(giaTri)) {
    return baoLoi(emailInput, tbEmail, "✗ Email không hợp lệ (sai định dạng tên miền)");
  }

  return baoHopLe(emailInput, tbEmail);
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (!giaTri) {
    return baoLoi(matKhauInput, tbMatKhau, "✗ Vui lòng nhập mật khẩu");
  }
  if (giaTri.length < 6) {
    return baoLoi(matKhauInput, tbMatKhau, "✗ Mật khẩu phải có ít nhất 6 ký tự");
  }
  return baoHopLe(matKhauInput, tbMatKhau);
}

function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;
  if (!giaTri) {
    return baoLoi(xacNhanInput, tbXacNhan, "✗ Vui lòng nhập lại mật khẩu");
  }
  if (giaTri !== matKhauInput.value) {
    return baoLoi(xacNhanInput, tbXacNhan, "✗ Mật khẩu xác nhận không khớp");
  }
  return baoHopLe(xacNhanInput, tbXacNhan);
}

hoTenInput.addEventListener("input", () => {
  tbTong.textContent = "";
  kiemTraHoTen();
});

emailInput.addEventListener("input", () => {
  tbTong.textContent = "";
  kiemTraEmail();
});

matKhauInput.addEventListener("input", () => {
  tbTong.textContent = "";
  kiemTraMatKhau();
  if (xacNhanInput.value.length > 0) {
    kiemTraXacNhan();
  }
});

xacNhanInput.addEventListener("input", () => {
  tbTong.textContent = "";
  kiemTraXacNhan();
});

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();

  const okHoTen = kiemTraHoTen();
  const okEmail = kiemTraEmail();
  const okMatKhau = kiemTraMatKhau();
  const okXacNhan = kiemTraXacNhan();

  if (!okHoTen) {
    hoTenInput.focus();
    return;
  }
  if (!okEmail) {
    emailInput.focus();
    return;
  }
  if (!okMatKhau) {
    matKhauInput.focus();
    return;
  }
  if (!okXacNhan) {
    xacNhanInput.focus();
    return;
  }

  tbTong.textContent = "✓ Đăng ký tài khoản thành công!";
});
