const thresholds = {
  جامد: {
    fat:   { base: 100, small: [3, 17.5],  large: [21] },
    sugar: { base: 100, small: [5, 22.5],  large: [27] },
    salt:  { base: 100, small: [0.3, 1.5], large: [1.8] },
    trans: { base: 100, small: [0.5, 2],   large: [2] }
  },
  مایع: {
    fat:   { base: 150, small: [1.5, 8.75],  large: [10.5] },
    sugar: { base: 150, small: [2.5, 11.25], large: [13.5] },
    salt:  { base: 150, small: [0.3, 0.75],  large: [0.9] },
    trans: { base: 150, small: [0.5, 2],     large: [2] }
  }
};

const translations = {
  'انرژی': 'Energy',
  'قند': 'Sugar',
  'چربی': 'Fat',
  'نمک': 'Salt',
  'اسیدچرب ترانس': 'TFA'
};

function updateServingUnits() {
  const type = document.getElementById("foodType").value;
  const sel = document.getElementById("servingUnit");
  sel.innerHTML = "";

  const unit = type === "جامد" ? "گرم" : "میلی‌لیتر";
  const opt = document.createElement("option");
  opt.value = unit;
  opt.textContent = unit;
  sel.appendChild(opt);
}

function getColor(nutrient, per100, rawVal, size, type) {
  const cfg = thresholds[type][nutrient];
  const [g, o] = cfg.small;
  const [m] = cfg.large;

  const useRaw = size > cfg.base;
  const value = useRaw ? rawVal : per100;
  const orangeTh = useRaw ? m : o;

  if (value > orangeTh) return 'red';
  if (value > g) return 'orange';
  return 'green';
}

function render() {
  const name = document.getElementById("foodName").value.trim();
  const size = +document.getElementById("servingSize").value;

  if (!name || size <= 0) {
    document.getElementById("resultContainer").innerHTML = "";
    return;
  }

  const type = document.getElementById("foodType").value;
  const crit = document.getElementById("servingCriterion").value;
  const unit = document.getElementById("servingUnit").value;

  const e100 = +document.getElementById("energy100").value;
  const s100 = +document.getElementById("sugar100").value;
  const f100 = +document.getElementById("fat100").value;
  const sa100 = +document.getElementById("salt100").value;
  const t100 = +document.getElementById("trans100").value;

  const sugarStr = document.getElementById("sugar100").value;
  const fatStr = document.getElementById("fat100").value;
  const saltStr = document.getElementById("salt100").value;
  const transStr = document.getElementById("trans100").value;

  const raws = [
    isNaN(e100) ? NaN : e100 * size / 100,
    isNaN(s100) ? NaN : s100 * size / 100,
    isNaN(f100) ? NaN : f100 * size / 100,
    isNaN(sa100) ? NaN : sa100 * size / 100,
    isNaN(t100) ? NaN : t100 * size / 100
  ];

  const vals = raws.map(v => isNaN(v) ? "" : v.toFixed(3));

  const classes = [
    '',
    sugarStr === '' ? 'white' : getColor('sugar', s100, raws[1], size, type),
    fatStr === '' ? 'white' : getColor('fat', f100, raws[2], size, type),
    saltStr === '' ? 'white' : getColor('salt', sa100, raws[3], size, type),
    transStr === '' ? 'white' : getColor('trans', t100, raws[4], size, type)
  ];

  const shareLabel = crit
    ? `${crit} ${name} – ${size} ${unit}`
    : `${name} – ${size} ${unit}`;

  let html = `<table>
    <tr><th>ماده مغذی / Nutrient</th><th> اندازه سهم(${shareLabel})</th></tr>`;

  ['انرژی','قند','چربی','نمک','اسیدچرب ترانس'].forEach((fa, i) => {
    const en = translations[fa];
    const unitLbl = i === 0 ? 'کیلوکالری' : 'گرم';
    html += `<tr class="${classes[i]}"><td>${fa}/${en}</td><td>${vals[i]} ${unitLbl}</td></tr>`;
  });

  html += '</table>';
  document.getElementById("resultContainer").innerHTML = html;
}

function saveAsPNG() {
  const name = document.getElementById("foodName").value.trim() || 'table';
  html2canvas(document.getElementById("exportArea"), { backgroundColor: null, scale: 2 })
    .then(canvas => {
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `${name.replace(/\s+/g,'_')}.png`;
      link.click();
    });
}

function exportExcel() {
  const name = document.getElementById("foodName").value.trim() || 'table';
  const html = document.getElementById("resultContainer").innerHTML;

  const blob = new Blob(
    [`<html><meta charset="utf-8"><body>${html}</body></html>`],
    { type: 'application/vnd.ms-excel' }
  );

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name.replace(/\s+/g,'_')}.xls`;
  link.click();
}

function printTable() { window.print(); }

function clearInputs() {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("foodType").value = "جامد";
  document.getElementById("servingCriterion").value = "";
  updateServingUnits();
  document.getElementById("resultContainer").innerHTML = "";
}

function toggleHelp() {
  const overlay = document.getElementById("helpOverlay");
  overlay.style.display = overlay.style.display === 'flex' ? 'none' : 'flex';
}

window.addEventListener("DOMContentLoaded", () => {
  updateServingUnits();
  setTimeout(() => {
    const w = document.getElementById("welcomeOverlay");
    if (w) w.style.display = 'none';
  }, 5000);
});

document.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const inputs = Array.from(document.querySelectorAll("input, select"));
    const idx = inputs.indexOf(document.activeElement);

    if (idx > -1) {
      e.preventDefault();
      if (idx + 1 < inputs.length) inputs[idx + 1].focus();
      else render();
    }
  }
});