export type ServiceType = "tattoo" | "piercing";

export interface PortfolioPiece {
  src: string;
  alt: string;
  title?: string;
}

export const paul = {
  name: "Paul Doom",
  bookingFormUrl: "https://formspree.io/f/xdeebpjb",
  image: "/artists/paul-doom/Artist_Image.jpg",
  instagram: "https://www.instagram.com/doom_xii",
  tiktok: "https://www.tiktok.com/@doom_xii",
};

export const portfolio: PortfolioPiece[] = Array.from({ length: 6 }, (_, index) => ({
  src: `/artists/paul-doom/portfolio/Portfolio (${index + 1}).jpg`,
  alt: `Tattoo portfolio image ${index + 1} by Paul Doom`,
}));

export const theme = {
  eyebrow: "text-xs font-bold uppercase tracking-[0.24em] text-[#b29a64]",
  sectionHeading: "font-display mt-4 text-4xl font-bold tracking-tight text-stone-100 sm:text-6xl",
  panel: "border border-stone-800 bg-stone-900",
  heading: "text-stone-100",
  muted: "text-stone-400",
  accentText: "text-purple-300",
  ornament: "text-purple-400/60",
  accentButton: "inline-flex cursor-pointer items-center justify-center bg-purple-700 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-purple-600 active:bg-purple-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400",
  ghostButton: "inline-flex cursor-pointer items-center justify-center border border-stone-600 px-6 py-4 text-sm font-bold text-stone-100 transition-colors hover:border-purple-400 hover:text-purple-300 active:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400",
  textLink: "font-semibold text-purple-300 underline decoration-purple-700 underline-offset-4 transition-colors hover:text-purple-200 active:text-purple-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400",
};
