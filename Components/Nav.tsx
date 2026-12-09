import Link from "next/link";

interface NavProps {
  active?: "home" | "tattoos" | "piercings" | "artwork" | "about";
}

const Nav = ({ active }: NavProps) => (
  <header className="guild-nav border-b border-[#6f6040]/60">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-6 lg:px-10">
      <Link href="/" className="font-display text-xl font-bold tracking-[0.18em] text-[#d1c6a3]">PAUL DOOM</Link>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-bold uppercase tracking-[0.14em] text-stone-300 sm:gap-x-7">
        <Link href="/" className={`${active === "home" ? "text-purple-300" : ""} transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-purple-400`}>Guild Hall</Link>
        <Link href="/Portfolio/Tattoos" className={`${active === "tattoos" ? "text-purple-300" : ""} transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-purple-400`}>Tattoo Arms</Link>
        <Link href="/Portfolio/Piercings" className={`${active === "piercings" ? "text-purple-300" : ""} transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-purple-400`}>Shiny Relics</Link>
        <Link href="/Artwork" className={`${active === "artwork" ? "text-purple-300" : ""} transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-purple-400`}>Gallery</Link>
        <Link href="/About" className={`${active === "about" ? "text-purple-300" : ""} transition-colors hover:text-purple-300 focus-visible:outline-2 focus-visible:outline-purple-400`}>The Lore</Link>
      </div>
    </nav>
  </header>
);

export default Nav;