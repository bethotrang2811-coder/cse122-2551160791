const formViec = document.getElementById("form-viec");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

// Mảng trạng thái công việc ban đầu khớp giao diện mẫu
let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let idTiepTheo = 4;

// Kết xuất toàn bộ danh sách công việc ra DOM và cập nhật bộ đếm
function hienThiDanhSach() {
  danhSachEl.innerHTML = "";

  danhSachViec.forEach(function (viec) {
    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-hidden", "true");

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng công việc hoặc ô vuông để bật/tắt trạng thái hoàn thành
    li.addEventListener("click", function () {
      doiTrangThai(viec.id);
    });

    // Bấm nút Xoá để xóa công việc khỏi danh sách
    nutXoa.addEventListener("click", function (event) {
      event.stopPropagation();
      xoaViec(viec.id);
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    danhSachEl.appendChild(li);
  });

  capNhatThongKe();
}

// Thêm công việc mới
function themViec(ten) {
  const noiDung = ten.trim();
  if (!noiDung) return;

  danhSachViec.push({
    id: idTiepTheo++,
    ten: noiDung,
    done: false
  });

  hienThiDanhSach();
}

// Bật/tắt trạng thái hoàn thành (done)
function doiTrangThai(id) {
  danhSachViec = danhSachViec.map(function (viec) {
    if (viec.id === id) {
      return { id: viec.id, ten: viec.ten, done: !viec.done };
    }
    return viec;
  });
  hienThiDanhSach();
}

// Xóa công việc khỏi mảng
function xoaViec(id) {
  danhSachViec = danhSachViec.filter(function (viec) {
    return viec.id !== id;
  });
  hienThiDanhSach();
}

// Tự động đếm số việc chưa hoàn thành
function capNhatThongKe() {
  const soChuaXong = danhSachViec.filter(function (viec) {
    return !viec.done;
  }).length;
  chanTrangEl.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

// Lắng nghe sự kiện submit (hỗ trợ cả bấm nút Thêm và phím Enter)
formViec.addEventListener("submit", function (event) {
  event.preventDefault();
  themViec(oNhap.value);
  oNhap.value = "";
  oNhap.focus();
});

// Khởi chạy lần đầu khi mở trang
hienThiDanhSach();
