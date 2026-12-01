export const site = {
  name: "Leo Hart",
  firstName: "Leo",
  role: "design engineer",
  city: "Lisbon",
  timeZone: "Europe/Lisbon",
  email: "hello@leohart.com",
  portraits: ["/leo/portrait.jpg", "/leo/leo-2.jpg", "/leo/leo-3.jpg", "/leo/leo-4.jpg"],
  cityPhotos: [
    "/leo/lisbon.jpg",
    "/leo/lisbon-6.jpg",
    "/leo/lisbon-2.jpg",
    "/leo/lisbon-5.jpg",
    "/leo/lisbon-3.jpg",
    "/leo/lisbon-4.jpg",
  ],
  mail: "/leo/mail.png",
  links: [
    { label: "X", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

// The tees on the rail: just good tees, a little side line of their own
export const rack: { name: string; kind: "tee" | "crewneck"; colour: string; print: string }[] = [
  { name: "Wordmark Tee", kind: "tee", colour: "#1b1b1d", print: "/rack/tee-wordmark.jpg" },
  { name: "Essential Tee", kind: "tee", colour: "#f2f2f3", print: "/rack/tee-essential.jpg" },
  { name: "Run Club Tee", kind: "tee", colour: "#1e2330", print: "/rack/tee-runclub.jpg" },
  { name: "Athletic Crew", kind: "crewneck", colour: "#e6e0d5", print: "/rack/crew-athletic.jpg" },
  { name: "Move Quietly Tee", kind: "tee", colour: "#d8d8d5", print: "/rack/tee-quietly.jpg" },
  { name: "Number Tee", kind: "tee", colour: "#f2f2f3", print: "/rack/tee-number.jpg" },
];

export type Project = {
  title: string;
  kind: string;
  line: string;
  href: string;
  image: string;
  video: string;
  tint: string;
};

export const projects: Project[] = [
  {
    title: "SHOCKPROOF",
    kind: "Brand intro",
    line: "An intro that splits its name, flips photos faster and faster and bursts into a full-screen video.",
    href: "https://dimaac.com/projects/shockproof",
    image: "/work/shockproof.webp",
    video: "/work/shockproof.mp4",
    tint: "#ebe6df",
  },
  {
    title: "Text to timeline",
    kind: "Scroll effect",
    line: "Images jump out of a sentence and land on a video timeline as you scroll.",
    href: "https://dimaac.com/projects/butter-scroll",
    image: "/work/butter-scroll.webp",
    video: "/work/butter-scroll.mp4",
    tint: "#e7ebf1",
  },
  {
    title: "Scroll dial",
    kind: "Scroll story",
    line: "A dial of minerals that turns as you scroll, drawn from an image sequence on canvas.",
    href: "https://dimaac.com/projects/mineral-dial",
    image: "/work/mineral-dial.webp",
    video: "/work/mineral-dial.mp4",
    tint: "#ebeae5",
  },
  {
    title: "Flip book",
    kind: "3D page turn",
    line: "A sketchbook whose pages turn in 3D, built with GSAP.",
    href: "https://dimaac.com/projects/book",
    image: "/work/flip-book.webp",
    video: "/work/flip-book.mp4",
    tint: "#eee8e0",
  },
  {
    title: "Team cards in 3D",
    kind: "3D scroll",
    line: "Team cards that tip back into the page in 3D as the next one scrolls up.",
    href: "https://dimaac.com/projects/our-team",
    image: "/work/our-team.webp",
    video: "/work/our-team.mp4",
    tint: "#e8ebe4",
  },
  {
    title: "Jelly spiral scroll",
    kind: "WebGL scroll",
    line: "A spiral of cards in WebGL that bends like jelly when you scroll.",
    href: "https://dimaac.com/projects/wobble-scroll",
    image: "/work/wobble-scroll.webp",
    video: "/work/wobble-scroll.mp4",
    tint: "#ebe9f0",
  },
];
