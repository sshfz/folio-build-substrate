export type Project = {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  year: string;
  tags: string[];
  description: string;
  link: string;
};

export const projects: Project[] = [
  {
    id: "p1",
    title: "Mono Labs Identity System",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Black and white brand collateral on table",
    year: "2025",
    tags: ["Identity", "Print", "Art Direction"],
    description: "A modular monochrome identity with a kinetic accent for a climate-tech studio.",
    link: "https://unsplash.com/"
  },
  {
    id: "p2",
    title: "Rove App Visual Language",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Monochrome UI screens on a dark background",
    year: "2024",
    tags: ["Product", "Visual Design"],
    description: "A grayscale UI kit with a single vibrant accent for interactions and wayfinding.",
    link: "https://unsplash.com/"
  },
  {
    id: "p3",
    title: "FWD Studio Editorial",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Magazine spreads with strong typography",
    year: "2024",
    tags: ["Editorial", "Typography"],
    description: "Print editorial with cinematic pacing, bold type, and tactile finishes.",
    link: "https://unsplash.com/"
  },
  {
    id: "p4",
    title: "Nadir Exhibit Visuals",
    image: "https://images.unsplash.com/photo-1493119508027-2b584f234d6c?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Gallery installation in monochrome",
    year: "2023",
    tags: ["Experiential", "CGI"],
    description: "Large-scale projections and environmental typography for an installation.",
    link: "https://unsplash.com/"
  },
  {
    id: "p5",
    title: "Frame Festival Titles",
    image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Abstract flowing fabric",
    year: "2023",
    tags: ["Motion", "Titles"],
    description: "Motion identity built from fabric simulations and high-contrast type.",
    link: "https://unsplash.com/"
  },
  {
    id: "p6",
    title: "Northbound Packaging",
    image: "https://images.unsplash.com/photo-1504093376055-b3094b674dcb?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Minimal packaging on dark surface",
    year: "2022",
    tags: ["Packaging", "Identity"],
    description: "Monochrome packaging with tactile stocks and a sharp accent ribbon.",
    link: "https://unsplash.com/"
  }
];
