// Find the parts of the page we need
const grid = document.getElementById("gallery-grid");
const lookSel = document.getElementById("lookFilter");
const colourSel = document.getElementById("colourFilter");
const regionSel = document.getElementById("regionFilter");
const searchBox = document.getElementById("search");

// Add options to a dropdown, with no duplicates
function fillOptions(select, values) {
  Array.from(new Set(values)).sort().forEach(function (v) {
    const option = document.createElement("option");
    option.value = v;
    option.textContent = v;
    select.appendChild(option);
  });
}

fillOptions(lookSel, FABRICS.map(function (f) { return f.look; }));
fillOptions(regionSel, FABRICS.map(function (f) { return f.region; }));
fillOptions(colourSel, FABRICS.flatMap(function (f) { return f.colours; }));

// Show the fabrics that match the search and filters
function render() {
  const look = lookSel.value;
  const colour = colourSel.value;
  const region = regionSel.value;
  const text = searchBox.value.trim().toLowerCase();

  const matches = FABRICS.filter(function (f) {
    if (look && f.look !== look) return false;
    if (region && f.region !== region) return false;
    if (colour && !f.colours.includes(colour)) return false;
    if (text && !(f.name + " " + f.country).toLowerCase().includes(text)) return false;
    return true;
  });

  grid.innerHTML = "";
  matches.forEach(function (f) {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4";
    col.innerHTML =
      '<a href="profile.html?fabric=' + f.id + '" class="text-decoration-none text-reset">' +
      '<div class="card h-100">' +
      '<img src="' + f.image + '" class="card-img-top" alt="' + f.name + ' fabric pattern">' +
      '<div class="card-body">' +
      '<h2 class="h5">' + f.name + '</h2>' +
      '<p class="text-muted mb-0">' + f.country + ' · ' + f.look + '</p>' +
      '</div></div></a>';
    grid.appendChild(col);
  });

  document.getElementById("resultCount").textContent =
    matches.length + " of " + FABRICS.length + " fabrics shown";
  document.getElementById("noResults").classList.toggle("d-none", matches.length > 0);
}

// Update the gallery whenever a filter or the search changes
lookSel.addEventListener("change", render);
colourSel.addEventListener("change", render);
regionSel.addEventListener("change", render);
searchBox.addEventListener("input", render);

render();