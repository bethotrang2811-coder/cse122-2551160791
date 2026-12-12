const nutGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatGiaoDien(laCheDoToi) {
  document.body.classList.toggle("toi", laCheDoToi);
  nutGat.setAttribute("aria-checked", String(laCheDoToi));
  trangThai.textContent = laCheDoToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

const cheDoDaLuu = localStorage.getItem("che-do-giao-dien");
capNhatGiaoDien(cheDoDaLuu === "toi");

nutGat.addEventListener("click", () => {
  const laCheDoToi = !document.body.classList.contains("toi");
  capNhatGiaoDien(laCheDoToi);
  localStorage.setItem("che-do-giao-dien", laCheDoToi ? "toi" : "sang");
});
