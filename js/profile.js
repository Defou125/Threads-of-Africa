// Read which fabric to show from the web address, e.g. profile.html?fabric=kente
const params = new URLSearchParams(window.location.search);
const fabric = getFabric(params.get("fabric")) || FABRICS[0];

// Fill in the page with that fabric's details
document.title = "Threads of Africa - " + fabric.name;
document.getElementById("crumb-name").textContent = fabric.name;
document.getElementById("profile-name").textContent = fabric.name;
document.getElementById("profile-where").textContent = fabric.country + " · " + fabric.region;
document.getElementById("txt-made").textContent = fabric.made;
document.getElementById("txt-meaning").textContent = fabric.meaning;
document.getElementById("txt-origin").textContent = fabric.origin;

// List the sources for this fabric's text
const sourceList = document.getElementById("txt-sources");
fabric.sources.forEach(function (source) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = source.url;
  link.textContent = source.title;
  link.target = "_blank";
  link.rel = "noopener";
  item.appendChild(link);
  sourceList.appendChild(item);
});

const img = document.getElementById("profile-img");
img.src = fabric.image;
img.alt = fabric.name + " fabric pattern";

// Similar fabrics: same look first, then others, never the current fabric
const others = FABRICS.filter(function (f) { return f.id !== fabric.id; });
const sameLook = others.filter(function (f) { return f.look === fabric.look; });
const rest = others.filter(function (f) { return f.look !== fabric.look; });
const similar = sameLook.concat(rest).slice(0, 3);

const row = document.getElementById("similar-row");
similar.forEach(function (f) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-4";
  col.innerHTML =
    '<a href="profile.html?fabric=' + f.id + '" class="text-decoration-none text-reset">' +
    '<div class="card h-100">' +
    '<img src="' + f.image + '" class="card-img-top" alt="' + f.name + ' fabric pattern">' +
    '<div class="card-body"><h3 class="h6 mb-0">' + f.name + '</h3></div>' +
    '</div></a>';
  row.appendChild(col);
});