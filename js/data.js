// Text is paraphrased from the sources listed with each fabric.
const FABRICS = [
  {
    id: "kente",
    name: "Kente",
    country: "Ghana",
    region: "West Africa",
    look: "Geometric",
    colours: ["Gold", "Red", "Green", "Black"],
    image: "images/kente.jpg",
    made: "Narrow strips are woven on a small double-heddle handloom, traditionally by men, then stitched together to form a larger cloth.",
    meaning: "Weaves, patterns and colours often carry symbolic meaning. Many patterns are given names, usually by the weaver, based on proverbs, current events or everyday objects.",
    origin: "Traditionally made and worn by the Asante and Ewe peoples, mainly in what is now Ghana. Historically it was reserved for royalty and the elite.",
    sources: [
      { title: "Victoria and Albert Museum: Kente (O263818)", url: "https://collections.vam.ac.uk/item/O263818" },
      { title: "Victoria and Albert Museum: Kente textile (O164606)", url: "https://collections.vam.ac.uk/item/O164606/kente-textile-unknown" }
    ]
  },
  {
    id: "adire",
    name: "Adire",
    country: "Nigeria",
    region: "West Africa",
    look: "Abstract",
    colours: ["Blue", "White"],
    image: "images/adire.jpg",
    made: "Patterns are made by tying, stitching or painting starch onto cotton cloth as a resist, before dyeing it in indigo.",
    meaning: "Patterns are given names, which often vary from town to town and change over time. Many designs relate to specific proverbs and events.",
    origin: "Traditionally made and worn by women in the Yoruba region of south-western Nigeria, with Ibadan well known for hand-painted cloth.",
    sources: [
      { title: "Victoria and Albert Museum: Adire, tied and dyed indigo textiles", url: "https://www.vam.ac.uk/articles/adire-tied-and-dyed-indigo-textiles" },
      { title: "Victoria and Albert Museum: Adire cloth (O297293)", url: "https://collections.vam.ac.uk/item/O297293" }
    ]
  },
  {
    id: "bogolan",
    name: "Bogolan",
    country: "Mali",
    region: "West Africa",
    look: "Geometric",
    colours: ["Brown", "Black", "Cream"],
    image: "images/bogolan.jpg",
    made: "Strips of woven cotton are joined into a cloth, which is painted with an iron-rich mud. Traditionally women painted it by hand outside the cities; newer bogolan made in cities is typically stamped by men.",
    meaning: "Symbolic designs carry visual messages, and some represent historical events. The cloth was once worn as protection.",
    origin: "Mali, where it is associated with the Bamana people.",
    sources: [
      { title: "Fashion Institute of Technology, Fashion History Timeline: Bogolanfini", url: "https://fashionhistory.fitnyc.edu/bogolanfini/" }
    ]
  },
  {
    id: "kuba",
    name: "Kuba cloth",
    country: "Democratic Republic of the Congo",
    region: "Central Africa",
    look: "Geometric",
    colours: ["Tan", "Black", "Rust"],
    image: "images/kuba.jpg",
    made: "Men weave raffia palm fibre on hand looms to make the base cloth. Women then decorate it with embroidery, appliqué and a dense cut pile.",
    meaning: "Kuba cloth was a sign of status and wealth. It was displayed at funerals, and small squares were historically used as currency.",
    origin: "The ancient Kuba kingdom of central Africa, in what is now the Democratic Republic of the Congo.",
    sources: [
      { title: "Victoria and Albert Museum: Kuba cloth (O89315)", url: "https://collections.vam.ac.uk/item/O89315/kuba-cloth-kuba-cloth-unknown" },
      { title: "Palmer Museum of Art, Penn State: African Brilliance, catalogue 36", url: "https://exhibitions.psu.edu/s/african-brilliance/page/catalogue-36" }
    ]
  },
  {
    id: "waxprint",
    name: "Wax print",
    country: "West and Central Africa",
    region: "West Africa",
    look: "Floral",
    colours: ["Teal", "Orange", "Red"],
    image: "images/waxprint.jpg",
    made: "A batik-inspired cloth with roots in Indonesian batik. Today it is made industrially, for example by the Dutch firm Vlisco.",
    meaning: "Many prints were given names and stories by the women who sold them, so a print could say something about the person wearing it.",
    origin: "Batik from Java was sold internationally by the Dutch. Dutch-made batik-style prints then found a market in West and Central Africa.",
    sources: [
      { title: "Victoria and Albert Museum blog: Fabric of the African diaspora", url: "https://www.vam.ac.uk/blog/museum-life/fabric-of-the-african-diaspora" },
      { title: "WIPO: The fabled cloth and its IP future", url: "https://www.wipo.int/web/ip-advantage/w/stories/the-fabled-cloth-and-its-ip-future" }
    ]
  }
];

// Finds one fabric by the id, for example getFabric("kente")
function getFabric(id) {
  return FABRICS.find(function (f) { return f.id === id; });
}
