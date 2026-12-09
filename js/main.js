// Fabrics to feature on the home page
const featuredIds = ["kente", "adire", "waxprint"];

// Find the empty row in the page
const row = document.getElementById("featured-row");

// Make one card for each featured fabric
featuredIds.forEach(function (id) {
const f = getFabric(id);

const col = document.createElement("div");
col.className = "col-12 col-md-4";
col.innerHTML =
 '<a href="profile.html?fabric=' + f.id + '" class="text-decoration-none text-reset">' +
    '<div class="card h-100">' +
    '<img src="' + f.image + '" class="card-img-top" alt="' + f.name + ' fabric pattern">' +
    '<div class="card-body">' +
    '<h3 class="h5">' + f.name + '</h3>' +
    '<p class="text-muted mb-0">' + f.country + '</p>' +
    '</div></div></a>';

  row.appendChild(col);
});