"use strict";

const formLich = document.getElementById("form-lich");
const namEl = document.getElementById("nam");
const thangEl = document.getElementById("thang");
const ngayEl = document.getElementById("ngay");
const thuEl = document.getElementById("thu");
const loiChaoEl = document.getElementById("loi-chao");
const thongBaoLoiEl = document.getElementById("thong-bao-loi");

const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");

const dinhDangThuVN = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng!";
  } else if (gio <= 17) {
    loiChaoEl.textContent = "Chào buổi chiều!";
  } else {
    loiChaoEl.textContent = "Chào buổi tối!";
  }
}

function layTenThu(date) {
  const thu = dinhDangThuVN.format(date).trim();
  return thu.charAt(0).toUpperCase() + thu.slice(1);
}

function capNhatToLich() {
  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);

  if (
    !Number.isInteger(ngay) ||
    !Number.isInteger(thang) ||
    !Number.isInteger(nam) ||
    ngay < 1 ||
    ngay > 31 ||
    thang < 1 ||
    thang > 12 ||
    nam < 1 ||
    nam > 9999
  ) {
    thongBaoLoiEl.textContent = "Vui lòng nhập Ngày, Tháng, Năm hợp lệ.";
    return;
  }

  const date = new Date(nam, thang - 1, ngay);
  date.setFullYear(nam);

  if (
    date.getFullYear() !== nam ||
    date.getMonth() !== thang - 1 ||
    date.getDate() !== ngay
  ) {
    thongBaoLoiEl.textContent = `Ngày ${ngay}/${thang}/${nam} không tồn tại.`;
    return;
  }

  thongBaoLoiEl.textContent = "";
  namEl.textContent = String(nam);
  thangEl.textContent = `Tháng ${thang}`;
  ngayEl.textContent = String(ngay);
  thuEl.textContent = layTenThu(date);
}

formLich.addEventListener("submit", (event) => {
  event.preventDefault();
  capNhatToLich();
  capNhatLoiChao();
});

capNhatToLich();
capNhatLoiChao();
