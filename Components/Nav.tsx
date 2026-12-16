import Link from "next/link";
import InkDrips from "./InkDrips";

interface NavProps {
  active?: "home" | "tattoos" | "piercings" | "artwork" | "about" | "tattoo" | "piercing";
}

const navLinks: { id: NonNullable<NavProps["active"]>; href: string; label: string }[] = [
  { id: "home", href: "/", label: "Home" },
  { id: "tattoos", href: "/Portfolio/Tattoos", label: "Tattoos" },
  { id: "piercings", href: "/Portfolio/Piercings", label: "Piercings" },
  { id: "artwork", href: "/Artwork", label: "Artwork" },
  { id: "about", href: "/About", label: "About" },
  { id: "tattoo", href: "/Booking/tattoo", label: "Book a Tattoo" },
  { id: "piercing", href: "/Booking/piercing", label: "Book a Piercing" }
];

const Nav = ({ active }: NavProps) => (
  <header className="site-nav border-b border-stone-800">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-6 lg:px-10">
      <Link href="/" className="font-display text-xl font-bold tracking-[0.18em] text-stone-100">PAUL DOOM</Link>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-bold uppercase tracking-[0.14em] text-stone-300 sm:gap-x-7">
        {navLinks.map(({ id, href, label }) => (
          <Link
            key={id}
            href={href}
            aria-current={active === id ? "page" : undefined}
            className={`${active === id ? "text-purple-300" : ""} inline-flex items-center gap-1.5 transition-colors hover:text-purple-200 focus-visible:outline-2 focus-visible:outline-purple-400`}
          >
            {active === id && (
              <span
                aria-hidden="true"
                className="h-4 w-5 shrink-0 -rotate-[25deg] drop-shadow-[0_0_6px_rgba(192,132,252,0.55)]"
              >
                <span className="block h-full w-full bg-purple-400 [mask-image:url('/artists/paul-doom/DooM_Monster_Logo.png')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:auto_125%]" />
              </span>
            )}
            {label}
          </Link>
        ))}
      </div>
    </nav>
    <span className="nav-ink" aria-hidden="true">
      <span className="nav-ink__stream" />
      <InkDrips />
    </span>
  </header>
);

export default Nav;