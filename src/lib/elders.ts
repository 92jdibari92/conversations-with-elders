export interface Elder {
  id: string;
  name: string;
  descriptor: string;
  oneLine: string;
  tags: string[];
  quote: string;
  photo: string;
  buttonHref: string;
  external: boolean;
}

export const ELDERS: Elder[] = [
  {
    id: "gail-lacroix",
    name: "Gail LaCroix",
    descriptor: "Durango, Colorado",
    oneLine:
      "A maverick who carved her own path — creative, Reiki Master, and fierce champion of authentic expression.",
    tags: [
      "Creativity",
      "Healing",
      "Authentic Expression",
      "Feminine Wisdom",
      "Spirit",
      "Maverick",
    ],
    quote: "Quote from conversation coming soon.",
    photo: "/elders/gail-lacroix.jpg",
    buttonHref: "#gail-lacroix",
    external: false,
  },
  {
    id: "eduardo-wayo-longoria",
    name: 'Eduardo "Wayo" Longoria',
    descriptor: "Austin, Texas · Age 82",
    oneLine:
      "Keeper of the community table — co-founder of Casa de Luz, feeding Austin's soul through plant-based community since 1991.",
    tags: [
      "Community",
      "Food as Medicine",
      "Sustainability",
      "Elder Wisdom",
      "Activism",
    ],
    quote:
      "When individuals enter such a space and embrace its purpose, they are met with an atmosphere of care and intentionality that makes transformation inevitable.",
    photo: "/elders/eduardo.jpg",
    buttonHref: "https://casadeluz.org",
    external: true,
  },
  {
    id: "dr-richard-massey",
    name: "Dr. Richard Massey, MD",
    descriptor: "Austin, Texas · 51 Years of Healing",
    oneLine:
      "From battlefield medicine to soul-level healing — bridging conventional medicine with the profound intelligence of the heart for over five decades.",
    tags: [
      "Heart Intelligence",
      "Healing",
      "Ancestral Patterns",
      "Integrative Medicine",
      "Soul Work",
    ],
    quote:
      "The heart is not merely a pump — it is our most powerful center of intelligence.",
    photo: "/elders/richard-massey.jpg",
    buttonHref: "https://richardmasseymd.com",
    external: true,
  },
  {
    id: "mark",
    name: "Mark",
    descriptor: "Austin, Texas · An Original",
    oneLine:
      "An Austin original — quietly tending the land nobody asked him to tend, planting blue oaks in the Greenbelt, living exactly as he pleases.",
    tags: [
      "Stewardship",
      "Nature",
      "Authenticity",
      "Urban Ecology",
      "Presence",
      "Austin",
    ],
    quote: "Quote from conversation coming soon.",
    photo: "/elders/mark.jpg",
    buttonHref: "#mark",
    external: false,
  },
];
