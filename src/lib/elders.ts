export interface Elder {
  id: string;
  name: string;
  title: string;
  location: string;
  photo: string;
  videoUrl: string;
  bio: string;
  links: { label: string; url: string }[];
}

export const ELDERS: Elder[] = [
  {
    id: "eduardo-wayo-longoria",
    name: 'Eduardo "Wayo" Longoria',
    title: "Elder & Traditional Wisdom Keeper",
    location: "Mexico",
    photo: "/elders/eduardo.jpg",
    videoUrl: "https://www.youtube.com/embed/8FXBrcMNfbU",
    bio: "A conversation from the edge of the inner wilderness — stories, tradition, and the wisdom of a life lived in devotion to craft and community.",
    links: [
      { label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=8FXBrcMNfbU" },
    ],
  },
  {
    id: "dr-richard-massey",
    name: "Dr. Richard Massey",
    title: "Elder",
    location: "",
    photo: "/elders/richard-massey.jpg",
    videoUrl: "",
    bio: "Add Dr. Richard Massey's story here.",
    links: [],
  },
  {
    id: "gail-lacroix",
    name: "Gail LaCroix",
    title: "Elder & Reiki Master",
    location: "Durango, Colorado",
    photo: "/elders/gail-lacroix.jpg",
    videoUrl: "https://www.youtube.com/embed/AOvoDY5RE24",
    bio: "A chance meeting on the Animas River Trail led to a conversation with a woman who has spent her life carving her own path. Raised Catholic, Gail knew early on that the roles society expected of her didn't fit — so she became a maverick instead: a creative, a reiki master, and a lover of life's mysteries, devoted to helping others find their authentic expression.",
    links: [
      { label: "Watch on YouTube", url: "https://www.youtube.com/watch?v=AOvoDY5RE24" },
    ],
  },
  {
    id: "mark",
    name: "Mark",
    title: "Elder",
    location: "",
    photo: "/elders/mark.jpg",
    videoUrl: "",
    bio: "Add Mark's story here.",
    links: [],
  },
];
