// The drawing board and its pen
const canvas = document.getElementById("preview");
const ctx = canvas.getContext("2d");
const msg = document.getElementById("studioMsg");
const hint = document.getElementById("hint");

// The choices on offer. Each palette is [background, colour 1, colour 2]
const DESIGNS = ["Stripes", "Diamonds", "Circles", "Squares"];
const PALETTES = [
  { name: "Gold and green", colours: ["#f3ead7", "#d4a017", "#2e7d32"] },
  { name: "Indigo and white", colours: ["#1b2a6b", "#f5f5f0", "#8aa0e0"] },
  { name: "Earth tones", colours: ["#e8dcc0", "#3b2a1a", "#a0522d"] },
  { name: "Red and black", colours: ["#faf7f2", "#b22222", "#111111"] },
  { name: "Teal and orange", colours: ["#0b7a75", "#f4a300", "#c1272d"] }
];

// What the user has chosen so far
let design = null;
let palette = null;
let size = 80;

// Draw the pattern by repeating one tile across the board
function draw() {
  ctx.fillStyle = palette ? palette.colours[0] : "#dddddd";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!design || !palette) {
    if (!design && !palette) hint.textContent = "Choose a design and a colour palette to start.";
    else if (!design) hint.textContent = "Now choose a design.";
    else hint.textContent = "Now choose a colour palette.";
    return;
  }
  hint.textContent = "";

  const s = size;
  const c = palette.colours;
  for (let y = 0; y < canvas.height; y += s) {
    for (let x = 0; x < canvas.width; x += s) {
      if (design === "Stripes") {
        ctx.fillStyle = c[1];
        ctx.fillRect(x, y, s / 3, s);
        ctx.fillStyle = c[2];
        ctx.fillRect(x + s / 2, y, s / 6, s);
      } else if (design === "Diamonds") {
        ctx.fillStyle = c[1];
        ctx.beginPath();
        ctx.moveTo(x + s / 2, y + s * 0.1);
        ctx.lineTo(x + s * 0.9, y + s / 2);
        ctx.lineTo(x + s / 2, y + s * 0.9);
        ctx.lineTo(x + s * 0.1, y + s / 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = c[2];
        ctx.fillRect(x + s * 0.42, y + s * 0.42, s * 0.16, s * 0.16);
      } else if (design === "Circles") {
        ctx.strokeStyle = c[1];
        ctx.lineWidth = Math.max(3, s / 16);
        ctx.beginPath();
        ctx.arc(x + s / 2, y + s / 2, s * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = c[2];
        ctx.beginPath();
        ctx.arc(x + s / 2, y + s / 2, s * 0.14, 0, Math.PI * 2);
        ctx.fill();
      } else if (design === "Squares") {
        ctx.strokeStyle = c[1];
        ctx.lineWidth = Math.max(3, s / 16);
        ctx.strokeRect(x + s * 0.1, y + s * 0.1, s * 0.8, s * 0.8);
        ctx.fillStyle = c[2];
        ctx.fillRect(x + s * 0.35, y + s * 0.35, s * 0.3, s * 0.3);
      }
    }
  }
}

// Make one button for each design
const designBox = document.getElementById("designOptions");
DESIGNS.forEach(function (name) {
  const col = document.createElement("div");
  col.className = "col-6";
  col.innerHTML = '<button type="button" class="btn btn-outline-dark w-100">' + name + '</button>';
  const button = col.querySelector("button");
  button.addEventListener("click", function () {
    design = name;
    designBox.querySelectorAll("button").forEach(function (b) { b.className = "btn btn-outline-dark w-100"; });
    button.className = "btn btn-dark w-100";
    msg.textContent = "";
    draw();
  });
  designBox.appendChild(col);
});

// Make one round swatch for each palette
const paletteBox = document.getElementById("paletteOptions");
PALETTES.forEach(function (p) {
  const swatch = document.createElement("button");
  swatch.type = "button";
  swatch.className = "swatch";
  swatch.title = p.name;
  swatch.setAttribute("aria-label", p.name);
  swatch.style.background = "linear-gradient(135deg, " + p.colours[0] + " 33%, " + p.colours[1] + " 33% 66%, " + p.colours[2] + " 66%)";
  swatch.addEventListener("click", function () {
    palette = p;
    paletteBox.querySelectorAll(".swatch").forEach(function (sw) { sw.classList.remove("selected"); });
    swatch.classList.add("selected");
    document.getElementById("paletteName").textContent = p.name;
    msg.textContent = "";
    draw();
  });
  paletteBox.appendChild(swatch);
});

// The slider changes the size of the repeat, live
const slider = document.getElementById("sizeSlider");
slider.addEventListener("input", function () {
  size = Number(slider.value);
  draw();
});

// Download only works once a design and a palette are chosen
document.getElementById("downloadBtn").addEventListener("click", function () {
  if (!design || !palette) {
    msg.className = "small mt-2 text-danger";
    if (!design && !palette) msg.textContent = "Please choose a design and a colour palette before downloading.";
    else if (!design) msg.textContent = "Please choose a design before downloading.";
    else msg.textContent = "Please choose a colour palette before downloading.";
    return;
  }
  const link = document.createElement("a");
  link.download = "my-threads-of-africa-pattern.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  msg.className = "small mt-2 text-success";
  msg.textContent = "Your pattern has been downloaded.";
});

// Reset clears every choice
document.getElementById("resetBtn").addEventListener("click", function () {
  design = null;
  palette = null;
  size = 80;
  slider.value = 80;
  document.getElementById("paletteName").textContent = "none";
  designBox.querySelectorAll("button").forEach(function (b) { b.className = "btn btn-outline-dark w-100"; });
  paletteBox.querySelectorAll(".swatch").forEach(function (sw) { sw.classList.remove("selected"); });
  msg.className = "small mt-2 text-muted";
  msg.textContent = "Studio reset. Choose a design to start again.";
  draw();
});

draw();