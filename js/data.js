const FABRICS = [
    {

        id: "kente",
        name: "Kente",
        country: "Ghana",
        region: "West Africa",
        look: "Geometric",
    colours: ["Gold", "Red", "Green", "Black"],
    image: "images/kente.jpg",
    made: "Narrow strips are woven on a loom, then sewn together edge to edge to form a larger cloth.",
    meaning: "Colours and patterns carry meanings, such as gold for status and wealth, and green for growth.",
    origin: "Ghana, traditionally woven by the Ashanti and Ewe peoples, and historically linked to royalty."
  },
  {
    id: "adire",
    name: "Adire",
    country: "Nigeria",
    region: "West Africa",
    look: "Abstract",
    colours: ["Blue", "White"],
    image: "images/adire.jpg",
    made: "Patterns are made by tying, stitching or painting a resist onto cloth before dyeing it in indigo.",
    meaning: "Designs often carry names and meanings, and can reflect proverbs, objects or everyday life.",
    origin: "Yoruba communities in south-western Nigeria, with Abeokuta well known for it."
  },
  {
    id: "bogolan",
    name: "Bogolan",
    country: "Mali",
    region: "West Africa",
    look: "Geometric",
    colours: ["Brown", "Black", "Cream"],
    image: "images/bogolan.jpg",
    made: "Handwoven cotton strips are dyed with plant extracts, then patterns are painted on with fermented mud.",
    meaning: "Patterns can carry symbolic messages about history, protection and social life.",
    origin: "Mali, associated with the Bamana people."
  },
  {
    id: "kuba",
    name: "Kuba cloth",
    country: "Democratic Republic of the Congo",
    region: "Central Africa",
    look: "Geometric",
    colours: ["Tan", "Black", "Rust"],
    image: "images/kuba.jpg",
    made: "Raffia palm fibre is woven into panels, then decorated with embroidery and applique, often by women.",
    meaning: "Complex geometric patterns signal status and are used in ceremonies and dress.",
    origin: "The Kuba kingdom in the Democratic Republic of the Congo."
  },
  {
    id: "waxprint",
    name: "Wax print",
    country: "West and Central Africa",
    region: "West Africa",
    look: "Floral",
    colours: ["Teal", "Orange", "Red"],
    image: "images/waxprint.jpg",
    made: "Wax is applied to cotton in a pattern, then the cloth is dyed, leaving bright, crisp designs. It is now made industrially.",
    meaning: "Many prints carry names and sayings, and are worn to send messages about status, events or personality.",
    origin: "Popular across West and Central Africa, with a history linked to Indonesian batik, Dutch trade and African markets."
  }
];

// Finds one fabric by the id, for example getFabric("kente")
function getFabric(id) {
  return FABRICS.find(function (f) { return f.id === id; });
}
