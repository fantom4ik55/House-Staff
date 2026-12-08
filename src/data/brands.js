export const brands = [
  {
    slug: "ikea",
    name: "IKEA",
    tagline: "Демократичный дизайн",
    cover: "/House-Staff/img/Mosaic/ikea.jpg",
    accent: "#005AA6",
  },
  {
    slug: "hoff",
    name: "Hoff",
    tagline: "Мебель для жизни",
    cover: "/House-Staff/img/Mosaic/hoff.jpeg",
    accent: "#DA0916",
  },
  {
    slug: "leroy",
    name: "Леруа Мерлен",
    tagline: "Всё для ремонта",
    cover: "/House-Staff/img/Mosaic/leroy.jpg",
    accent: "#78BE20",
  },
  {
    slug: "askona",
    name: "Askona",
    tagline: "Сон, который меняет жизнь",
    cover: "/House-Staff/img/Mosaic/askona.webp",
    accent: "#00B9BF",
  },
  {
    slug: "mrdoors",
    name: "Mr.Doors",
    tagline: "Двери и интерьер",
    cover: "/House-Staff/img/Mosaic/mrdoors.jpg",
    accent: "#8B5E3C",
  },
  {
    slug: "mariya",
    name: "Мария",
    tagline: "Кухни премиум-класса",
    cover: "/House-Staff/img/Mosaic/hoff.jpeg",
    accent: "#C8102E",
  },
  {
    slug: "stolplit",
    name: "Столплит",
    tagline: "Мебель от производителя",
    cover: "/House-Staff/img/Mosaic/leroy.jpg",
    accent: "#F59E0B",
  },
  {
    slug: "divany",
    name: "Диваны и Кресла",
    tagline: "Мягкая мебель",
    cover: "/House-Staff/img/Mosaic/divany.webp",
    accent: "#6366F1",
  },
];

export const getBrand = (slug) => brands.find((b) => b.slug === slug);