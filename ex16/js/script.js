"use strict";

const formThemViec = document.getElementById("form-them-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachViecEl = document.getElementById("danh-sach-viec");
const thongKeEl = document.getElementById("thong-ke");

let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let maTiepTheo = 4;

function capNhatThongKe() {
  const soViecChuaXong = danhSachCongViec.filter((viec) => !viec.done).length;
  thongKeEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function ketXuatDanhSach() {
  danhSachViecEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  danhSachCongViec.forEach((viec) => {
    const li = document.createElement("li");
    li.dataset.id = String(viec.id);
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("role", "checkbox");
    oKiem.setAttribute("aria-checked", String(viec.done));
    oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`); oKiem.tabIndex = 0;  const tenViec = document.createElement("span"); tenViec.className = "ten-viec"; tenViec.textContent = viec.ten;  const nutXoa = document.createElement("button"); nutXoa.type = "button"; nutXoa.className = "nut-xoa"; nutXoa.textContent = "Xoá"; nutXoa.setAttribute("aria-label", `Xoá công việc: ${viec.ten}`);

    li.append(oKiem, tenViec, nutXoa);
    fragment.appendChild(li);
  });

  danhSachViecEl.appendChild(fragment);
  capNhatThongKe();
}

function themCongViec(tenMoi) {
  const tenDaCat = tenMoi.trim();
  if (!tenDaCat) {
    return;
  }

  danhSachCongViec.push({
    id: maTiepTheo,
    ten: tenDaCat,
    done: false
  });
  maTiepTheo += 1;

  ketXuatDanhSach();
}

function doiTrangThaiCongViec(id) {
  danhSachCongViec = danhSachCongViec.map((viec) =>
    viec.id === id ? { ...viec, done: !viec.done } : viec
  );
  ketXuatDanhSach();
}

function xoaCongViec(id) {
  danhSachCongViec = danhSachCongViec.filter((viec) => viec.id !== id);
  ketXuatDanhSach();
}

formThemViec.addEventListener("submit", (event) => {
  event.preventDefault();
  themCongViec(oNhapViec.value);
  oNhapViec.value = "";
  oNhapViec.focus();
});

danhSachViecEl.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) {
    return;
  }

  const id = Number(li.dataset.id);

  if (event.target.closest(".nut-xoa")) {
    xoaCongViec(id);
    return;
  }

  doiTrangThaiCongViec(id);
});

danhSachViecEl.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const oKiem = event.target.closest(".o-kiem");
  if (!oKiem) {
    return;
  }

  event.preventDefault();
  const li = oKiem.closest("li");
  if (li) {
    doiTrangThaiCongViec(Number(li.dataset.id));
  }
});

ketXuatDanhSach();
