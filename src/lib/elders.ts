export interface ConnectLink {
  label: string;
  url?: string;
}

export interface Elder {
  id: string;
  name: string;
  shortName: string;
  descriptor: string;
  tags: string[];
  quote: string;
  photo: string;
  videoUrl?: string;
  bio: string;
  careAbout: string[];
  connect: ConnectLink[];
  support: string[];
}

export const ELDERS: Elder[] = [
  {
    id: "gail-lacroix",
    name: "Gail LaCroix",
    shortName: "Gail",
    descriptor: "Durango, Colorado",
    tags: [
      "Creativity",
      "Healing",
      "Authentic Expression",
      "Feminine Wisdom",
      "Spirit",
      "Maverick",
    ],
    quote: "Quote coming soon.",
    photo: "/elders/gail-lacroix.jpg",
    videoUrl: "https://www.youtube.com/embed/AOvoDY5RE24",
    bio: "I first met Gail on the Animas River Trail in downtown Durango — her smile, playful nature, and curiosity stopped me in my tracks. After running into her a few more times on the trail, I asked her to sit with me so we could channel some of her energy and wisdom together. Gail grew up Catholic and knew early on that society's prescribed roles for women were not for her. She carved her own way — and still does. She is a creative, a Reiki Master, a lover of life, open-minded to mystery, and deeply committed to helping people find their authentic expression.",
    careAbout: [
      "Helping people find and live their authentic expression.",
      "The healing power of creativity and energy work.",
      "Living outside the boundaries society prescribes.",
    ],
    connect: [{ label: "Links coming soon." }],
    support: ["Coming soon."],
  },
  {
    id: "eduardo-wayo-longoria",
    name: 'Eduardo "Wayo" Longoria',
    shortName: "Wayo",
    descriptor: "Austin, Texas · Age 82",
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
    bio: "Wayo Longoria has been feeding Austin's soul since 1991. He co-founded Casa de Luz — the House of Light — in an abandoned meat processing facility on Toomey Road, transforming it into one of Austin's most beloved community centers. Now 82 years old, he recently opened a second location. He came from a background far removed from plant-based living — but a profound personal transformation led him to dedicate his life to community, wholeness, and nourishment. He once called Casa de Luz the church he always wanted to belong to.",
    careAbout: [
      "Community as medicine.",
      "Food as a pathway to health and connection.",
      "The healing power of shared tables.",
      "Environmental sustainability and conscious living.",
    ],
    connect: [
      { label: "casadeluz.org", url: "https://casadeluz.org" },
      {
        label: "Instagram @casadeluzatx",
        url: "https://instagram.com/casadeluzatx",
      },
    ],
    support: [
      "Eat at Casa de Luz.",
      "Donate to casadeluzfoundation.org.",
      "Attend events.",
    ],
  },
  {
    id: "dr-richard-massey",
    name: "Dr. Richard Massey, MD",
    shortName: "Dr. Massey",
    descriptor: "Austin, Texas · 51 Years of Healing",
    tags: [
      "Heart Intelligence",
      "Healing",
      "Ancestral Patterns",
      "Integrative Medicine",
      "Soul Work",
    ],
    quote:
      "The heart is not merely a pump — it is our most powerful center of intelligence.",
    photo: "/elders/DrMasseyPhoto.jpg",
    videoUrl: "https://www.youtube.com/embed/JYkvZhCyN8c",
    bio: "Dr. Richard Massey has spent 51 years walking the path of healing — from U.S. Air Force medic to board-certified anesthesiologist to integrative healer whose work now bridges conventional medicine with the profound intelligence of the heart. Based in Austin, he guides individuals through Heart Coherence, Family Constellations, and Recall Healing — modalities that reach the ancestral and emotional roots of illness rather than just the symptoms. He runs a free weekly Family Constellation Circle every Monday at Casa de Luz, open to all.",
    careAbout: [
      "Heart-brain coherence and the intelligence of the heart.",
      "Healing ancestral and family patterns.",
      "Integrating the wisdom of the body with conventional medicine.",
      "Community healing through Family Constellations.",
    ],
    connect: [
      { label: "richardmasseymd.com", url: "https://richardmasseymd.com" },
      { label: "830-992-1143", url: "tel:8309921143" },
      { label: "docmassey@gmail.com", url: "mailto:docmassey@gmail.com" },
      {
        label: "Instagram @docmassey1949",
        url: "https://instagram.com/docmassey1949",
      },
    ],
    support: [
      "Attend his free weekly Family Constellation Circle every Monday at Casa de Luz.",
      "Book a session.",
      "Share his work.",
    ],
  },
  {
    id: "mark",
    name: "Mark",
    shortName: "Mark",
    descriptor: "Austin, Texas · An Original",
    tags: [
      "Stewardship",
      "Nature",
      "Authenticity",
      "Urban Ecology",
      "Presence",
      "Austin",
    ],
    quote: "Quote coming soon.",
    photo: "/elders/mark.jpg",
    bio: "I first noticed Mark out in the Greenbelt with a handful of seeds in his hand and more in his pocket — planting blue oaks under rocks, in the riverbed, all over the place. I had been wondering who was pulling invasive plants off the trail edges and placing them in the middle to die. Turns out it was him. He walked me around showing me every tree he had planted and the story behind each one. What struck me was how he cared for these public spaces as if they were entirely his own — because in the way that truly matters, they are. Mark is an Austin original. Always at Barton Springs. Climbing daily at the Greenbelt. Riding his bike around town. Always himself — playful, curious, and completely unbothered by what the world thinks a person should be doing with their time.",
    careAbout: [
      "Tending the urban wilderness nobody asks him to tend.",
      "Planting trees he wants to see grow.",
      "Living in authentic joyful communion with nature.",
      "The Greenbelt and Barton Springs as sacred spaces.",
    ],
    connect: [{ label: "Coming soon." }],
    support: [
      "Go plant something.",
      "Pull an invasive species.",
      "Tend a public space like it is yours.",
    ],
  },
];
