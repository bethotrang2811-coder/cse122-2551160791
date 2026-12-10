"use strict";

const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

const TOAN_TU_HAI_NGOI = ["+", "−", "×", "÷"];
let bieuThuc = "";
let daTinhXong = false;

function capNhatManHinh(giaTriKetQua = null) {
  phepTinhEl.textContent = bieuThuc;
  phepTinhEl.scrollLeft = phepTinhEl.scrollWidth;

  if (giaTriKetQua !== null) {
    ketQuaEl.textContent = giaTriKetQua;
    ketQuaEl.scrollLeft = ketQuaEl.scrollWidth;
  }
}

function layKyTuCuoi() {
  const chuoi = bieuThuc.trimEnd();
  return chuoi.length > 0 ? chuoi[chuoi.length - 1] : "";
}

function laySoHienTai() {
  const cacPhan = bieuThuc.split(/[+\−×÷()%]/);
  return cacPhan[cacPhan.length - 1].trim();
}

function xoaToanBo() {
  bieuThuc = "";
  daTinhXong = false;
  capNhatManHinh("0");
}

function nhapSoHoacDauCham(kyTu) {
  if (daTinhXong) {
    bieuThuc = "";
    daTinhXong = false;
  }

  const kyTuCuoi = layKyTuCuoi();

  if (kyTu === ".") {
    const soHienTai = laySoHienTai();
    if (soHienTai.includes(".")) {
      return;
    }
    if (soHienTai === "" || kyTuCuoi === ")" || kyTuCuoi === "%") {
      bieuThuc += "0.";
      capNhatManHinh();
      return;
    }
  }

  bieuThuc += kyTu;
  capNhatManHinh();
}

function nhapToanTu(toanTu) {
  if (daTinhXong) {
    const ketQuaHienTai = ketQuaEl.textContent;
    if (ketQuaHienTai.startsWith("Lỗi")) {
      bieuThuc = "";
    } else {
      bieuThuc = ketQuaHienTai;
    }
    daTinhXong = false;
  }

  const kyTuCuoi = layKyTuCuoi();

  if (toanTu === "%") {
    if (kyTuCuoi !== "" && !TOAN_TU_HAI_NGOI.includes(kyTuCuoi) && kyTuCuoi !== "(" && kyTuCuoi !== ".") {
      bieuThuc += "%";
      capNhatManHinh();
    }
    return;
  }

  if (kyTuCuoi === "") {
    if (toanTu === "−") {
      bieuThuc = "−";
      capNhatManHinh();
    }
    return;
  }

  if (kyTuCuoi === "(") {
    if (toanTu === "−") {
      bieuThuc += "−";
      capNhatManHinh();
    }
    return;
  }

  if (TOAN_TU_HAI_NGOI.includes(kyTuCuoi)) {
    bieuThuc = bieuThuc.replace(/\s*[+\−×÷]\s*$/, ` ${toanTu} `); } else { bieuThuc += ` ${toanTu} `;
  }

  capNhatManHinh();
}

function nhapDauNgoac() {
  if (daTinhXong) {
    bieuThuc = "";
    daTinhXong = false;
  }

  const soNgoacMo = (bieuThuc.match(/\(/g) || []).length;
  const soNgoacDong = (bieuThuc.match(/\)/g) || []).length;
  const kyTuCuoi = layKyTuCuoi();

  const coTheDongNgoac =
    soNgoacMo > soNgoacDong &&
    kyTuCuoi !== "" &&
    !TOAN_TU_HAI_NGOI.includes(kyTuCuoi) &&
    kyTuCuoi !== "(";

  bieuThuc += coTheDongNgoac ? ")" : "(";
  capNhatManHinh();
}

function tachToken(chuoiBieuThuc) {
  const chuanHoa = chuoiBieuThuc
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\s+/g, "");

  if (!chuanHoa) {
    return [];
  }

  let bieuThucDayDu = "";
  for (let i = 0; i < chuanHoa.length; i += 1) {
    const hienTai = chuanHoa[i];
    const truoc = i > 0 ? chuanHoa[i - 1] : "";
    const truocLaGiaTri = /[0-9)%]/.test(truoc);
    const hienTaiLaMoNgoac = hienTai === "(";
    const sauNgoacDongLaSo = /[)%]/.test(truoc) && /[0-9.]/.test(hienTai);

    if ((truocLaGiaTri && hienTaiLaMoNgoac) || sauNgoacDongLaSo) {
      bieuThucDayDu += "*";
    }
    bieuThucDayDu += hienTai;
  }

  const tokens = [];
  let i = 0;

  while (i < bieuThucDayDu.length) {
    const ch = bieuThucDayDu[i];

    if (/[0-9.]/.test(ch)) {
      let soStr = "";
      let demCham = 0;
      while (i < bieuThucDayDu.length && /[0-9.]/.test(bieuThucDayDu[i])) {
        if (bieuThucDayDu[i] === ".") {
          demCham += 1;
        }
        soStr += bieuThucDayDu[i];
        i += 1;
      }
      if (demCham > 1 || soStr === ".") {
        throw new Error("Lỗi cú pháp");
      }
      tokens.push({ type: "number", value: parseFloat(soStr) });
      continue;
    }

    if (ch === "(" || ch === ")") {
      tokens.push({ type: "paren", value: ch });
      i += 1;
      continue;
    }

    if (ch === "%") {
      tokens.push({ type: "operator", value: "u%" });
      i += 1;
      continue;
    }

    if (["+", "-", "*", "/"].includes(ch)) {
      const tokenTruoc = tokens[tokens.length - 1];
      const laToanTuMotNgoi =
        !tokenTruoc ||
        (tokenTruoc.type === "paren" && tokenTruoc.value === "(") ||
        (tokenTruoc.type === "operator" && tokenTruoc.value !== "u%");

      if (laToanTuMotNgoi) {
        if (ch === "-") {
          tokens.push({ type: "operator", value: "u-" });
        } else if (ch !== "+") {
          throw new Error("Lỗi cú pháp");
        }
      } else {
        tokens.push({ type: "operator", value: ch });
      }
      i += 1;
      continue;
    }

    throw new Error("Lỗi cú pháp");
  }

  return tokens;
}

function tinhGiaTriAnToan(chuoiBieuThuc) {
  const tokens = tachToken(chuoiBieuThuc);
  if (tokens.length === 0) {
    return "0";
  }

  const doUuTien = {
    "+": 1,
    "-": 1,
    "*": 2,
    "/": 2,
    "u-": 3,
    "u%": 4
  };

  const dauRaRPN = [];
  const nganXepToanTu = [];

  tokens.forEach((token) => {
    if (token.type === "number") {
      dauRaRPN.push(token);
      return;
    }

    if (token.type === "operator") {
      if (token.value === "u%") {
        dauRaRPN.push(token);
        return;
      }

      while (nganXepToanTu.length > 0) {
        const dinh = nganXepToanTu[nganXepToanTu.length - 1];
        if (dinh.type !== "operator") {
          break;
        }
        const ketHopTrai = token.value !== "u-";
        if (
          (ketHopTrai && doUuTien[token.value] <= doUuTien[dinh.value]) ||
          (!ketHopTrai && doUuTien[token.value] < doUuTien[dinh.value])
        ) {
          dauRaRPN.push(nganXepToanTu.pop());
        } else {
          break;
        }
      }
      nganXepToanTu.push(token);
      return;
    }

    if (token.type === "paren" && token.value === "(") {
      nganXepToanTu.push(token);
      return;
    }

    if (token.type === "paren" && token.value === ")") {
      let timThayNgoacMo = false;
      while (nganXepToanTu.length > 0) {
        const dinh = nganXepToanTu.pop();
        if (dinh.type === "paren" && dinh.value === "(") {
          timThayNgoacMo = true;
          break;
        }
        dauRaRPN.push(dinh);
      }
      if (!timThayNgoacMo) {
        throw new Error("Lỗi ngoặc");
      }
    }
  });

  while (nganXepToanTu.length > 0) {
    const dinh = nganXepToanTu.pop();
    if (dinh.type === "paren") {
      throw new Error("Lỗi ngoặc");
    }
    dauRaRPN.push(dinh);
  }

  const nganXepGiaTri = [];

  dauRaRPN.forEach((token) => {
    if (token.type === "number") {
      nganXepGiaTri.push(token.value);
      return;
    }

    if (token.value === "u-") {
      if (nganXepGiaTri.length < 1) {
        throw new Error("Lỗi cú pháp");
      }
      nganXepGiaTri.push(-nganXepGiaTri.pop());
      return;
    }

    if (token.value === "u%") {
      if (nganXepGiaTri.length < 1) {
        throw new Error("Lỗi cú pháp");
      }
      nganXepGiaTri.push(nganXepGiaTri.pop() / 100);
      return;
    }

    if (nganXepGiaTri.length < 2) {
      throw new Error("Lỗi cú pháp");
    }

    const b = nganXepGiaTri.pop();
    const a = nganXepGiaTri.pop();

    switch (token.value) {
      case "+":
        nganXepGiaTri.push(a + b);
        break;
      case "-":
        nganXepGiaTri.push(a - b);
        break;
      case "*":
        nganXepGiaTri.push(a * b);
        break;
      case "/":
        if (Math.abs(b) < 1e-12) {
          throw new Error("Lỗi chia 0");
        }
        nganXepGiaTri.push(a / b);
        break;
      default:
        throw new Error("Lỗi cú pháp");
    }
  });

  if (nganXepGiaTri.length !== 1 || !Number.isFinite(nganXepGiaTri[0])) {
    throw new Error("Lỗi cú pháp");
  }

  const lamTron = parseFloat(nganXepGiaTri[0].toFixed(10));
  return String(lamTron);
}

function thucHienTinh() {
  if (!bieuThuc.trim()) {
    return;
  }

  try {
    const ketQua = tinhGiaTriAnToan(bieuThuc);
    capNhatManHinh(ketQua);
  } catch (err) {
    capNhatManHinh(err.message || "Lỗi biểu thức");
  }
  daTinhXong = true;
}

banPhimEl.addEventListener("click", (event) => {
  const nut = event.target.closest("button");
  if (!nut) {
    return;
  }

  const { action, value } = nut.dataset;

  if (action === "clear") {
    xoaToanBo();
    return;
  }

  if (action === "paren") {
    nhapDauNgoac();
    return;
  }

  if (action === "equals") {
    thucHienTinh();
    return;
  }

  if (value) {
    if (/[0-9.]/.test(value)) {
      nhapSoHoacDauCham(value);
    } else {
      nhapToanTu(value);
    }
  }
});

document.addEventListener("keydown", (event) => {
  const phim = event.key;

  if (/^[0-9.]$/.test(phim)) {
    event.preventDefault();
    nhapSoHoacDauCham(phim);
    return;
  }

  if (phim === "+" || phim === "%") {
    event.preventDefault();
    nhapToanTu(phim);
    return;
  }

  if (phim === "-") {
    event.preventDefault();
    nhapToanTu("−");
    return;
  }

  if (phim === "*") {
    event.preventDefault();
    nhapToanTu("×");
    return;
  }

  if (phim === "/") {
    event.preventDefault();
    nhapToanTu("÷");
    return;
  }

  if (phim === "(" || phim === ")") {
    event.preventDefault();
    nhapDauNgoac();
    return;
  }

  if (phim === "Enter" || phim === "=") {
    event.preventDefault();
    thucHienTinh();
    return;
  }

  if (phim === "Escape" || phim.toLowerCase() === "c") {
    event.preventDefault();
    xoaToanBo();
    return;
  }

  if (phim === "Backspace") {
    event.preventDefault();
    if (daTinhXong) {
      xoaToanBo();
      return;
    }
    bieuThuc = bieuThuc.replace(/\s*[+\−×÷]\s*$/, "");
    if (bieuThuc.length > 0 && !/\s$/.test(bieuThuc)) {
      bieuThuc = bieuThuc.slice(0, -1);
    }
    capNhatManHinh(bieuThuc === "" ? "0" : null);
  }
});
