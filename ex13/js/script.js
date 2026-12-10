"use strict";

const anhGioChuc = document.getElementById("gio-chuc");
const anhGioDonVi = document.getElementById("gio-don-vi");
const anhPhutChuc = document.getElementById("phut-chuc");
const anhPhutDonVi = document.getElementById("phut-don-vi");
const anhGiayChuc = document.getElementById("giay-chuc");
const anhGiayDonVi = document.getElementById("giay-don-vi");
const cacDauHaiCham = document.querySelectorAll(".dau-hai-cham");
const loiChaoEl = document.getElementById("loi-chao");

function layDuongDanAnhSo(chuSo) {
  return `images/0${chuSo}.gif`;
}

function capNhatCapSo(giaTri, anhChuc, anhDonVi, donVi) {
  const hangChuc = Math.floor(giaTri / 10);
  const hangDonVi = giaTri % 10;

  anhChuc.src = layDuongDanAnhSo(hangChuc);
  anhChuc.alt = `Chữ số hàng chục của ${donVi}:${hangChuc}`;

  anhDonVi.src = layDuongDanAnhSo(hangDonVi);
  anhDonVi.alt = `Chữ số hàng đơn vị của ${donVi}:${hangDonVi}`;
}

function layLoiChao(gio) {
  if (gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhatDongHo() {
  const hienTai = new Date();
  const gio = hienTai.getHours();
  const phut = hienTai.getMinutes();
  const giay = hienTai.getSeconds();

  capNhatCapSo(gio, anhGioChuc, anhGioDonVi, "giờ");
  capNhatCapSo(phut, anhPhutChuc, anhPhutDonVi, "phút");
  capNhatCapSo(giay, anhGiayChuc, anhGiayDonVi, "giây");

  const hienThiHaiCham = giay % 2 === 0;
  cacDauHaiCham.forEach((dau) => {
    dau.style.visibility = hienThiHaiCham ? "visible" : "hidden";
  });

  loiChaoEl.textContent = layLoiChao(gio);
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
