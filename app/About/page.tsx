import Image from "next/image";
import Link from "next/link";
import Nav from "../../Components/Nav";
import { paul, theme } from "../lib";

const About = () => (
  <>
    <Nav active="about" />
    <main className="character-sheet mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
      <header className="character-sheet-header">
        <div>
          <p className={theme.eyebrow}>Character record · Witching Hour</p>
          <h1 className="font-display mt-3 text-5xl font-bold leading-[0.92] tracking-tight text-[#d8ceb2] sm:text-7xl">Paul Doom</h1>
        </div>
        <p className="character-class">Artist <span>/</span> Piercer <span>/</span> Level 20+</p>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[340px_1fr]">
        <div className="character-portrait">
          <div className="relative aspect-[4/5] overflow-hidden border border-[#9a8051]/70">
            <Image src={paul.image} alt="Paul Doom" fill priority sizes="(max-width: 1024px) 90vw, 420px" className="object-cover" />
          </div>
          <p>Portrait · Adventurer Record 001</p>
        </div>

        <section className="character-record" aria-label="Paul Doom character attributes">
          <div className="grid grid-cols-2 gap-px border border-[#756342]/70 bg-[#756342]/70 sm:grid-cols-3">
            {[
              ["Inkcraft", "20+"],
              ["Piercing", "20+"],
              ["Alignment", "Darkly Creative"],
            ].map(([label, value]) => (
              <div key={label} className="character-stat">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <dl className="character-details mt-5">
            <div><dt>Primary disciplines</dt><dd>Horror · Neo-Traditional · Blackwork</dd></div>
            <div><dt>Secondary disciplines</dt><dd>New School · Anime · Occult</dd></div>
            <div><dt>Home guild</dt><dd>Witching Hour</dd></div>
          </dl>

          <div className="mt-6 space-y-4 border-l border-[#756342]/60 pl-5 text-base leading-7 text-stone-400">
            <p>Paul Lonardo, aka Paul Doom, is a tattoo artist and body piercer with more than 20 years of experience.</p>
            <p>His roots in graffiti continue to shape a style steeped in horror, neo-traditional, new school, blackwork, anime, and the occult.</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/Booking/tattoo" className={theme.accentButton}>Commission a tattoo</Link>
            <Link href="/Booking/piercing" className={theme.ghostButton}>Request a piercing</Link>
          </div>
        </section>
      </div>
    </main>
  </>
);

export default About;