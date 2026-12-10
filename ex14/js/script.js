"use strict";

const danhSachKyQuan = [
  {
    stt: 1,
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    anh: "images/1-vinh-ha-long.jpg",
    width: 600,
    height: 400
  },
  {
    stt: 2,
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    anh: "images/2-son-doong.jpg",
    width: 600,
    height: 800
  },
  {
    stt: 3,
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    anh: "images/3-thac-ban-gioc.jpg",
    width: 600,
    height: 450
  },
  {
    stt: 4,
    ten: "Fansipan",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    anh: "images/4-fansipan.jpg",
    width: 600,
    height: 400
  },
  {
    stt: 5,
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    anh: "images/5-mekong.jpg",
    width: 600,
    height: 400
  },
  {
    stt: 6,
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    anh: "images/6-phong-nha.jpg",
    width: 600,
    height: 354
  }
];

function ketXuatDanhSachKyQuan() {
  const luoiEl = document.getElementById("luoi-ky-quan");
  if (!luoiEl) {
    return;
  }

  const fragment = document.createDocumentFragment();

  danhSachKyQuan.forEach((kyQuan, index) => {
    const theArticle = document.createElement("article");
    theArticle.className = "the";
    theArticle.tabIndex = 0;

    const hinhAnh = document.createElement("img");
    hinhAnh.src = kyQuan.anh;
    hinhAnh.alt = `${kyQuan.stt}.${kyQuan.ten}`;
    hinhAnh.width = kyQuan.width;
    hinhAnh.height = kyQuan.height;
    hinhAnh.loading = index < 3 ? "eager" : "lazy";
    hinhAnh.decoding = "async";

    const noiDungDiv = document.createElement("div");
    noiDungDiv.className = "noi-dung-the";

    const tieuDeH2 = document.createElement("h2");
    tieuDeH2.className = "tieu-de-the";
    tieuDeH2.textContent = `${kyQuan.stt}.${kyQuan.ten}`;

    const moTaP = document.createElement("p");
    moTaP.className = "mo-ta-the";
    moTaP.textContent = kyQuan.moTa;

    noiDungDiv.append(tieuDeH2, moTaP);
    theArticle.append(hinhAnh, noiDungDiv);
    fragment.appendChild(theArticle);
  });

  luoiEl.appendChild(fragment);
}

ketXuatDanhSachKyQuan();
