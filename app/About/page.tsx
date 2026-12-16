import Image from "next/image";
import Link from "next/link";
import Nav from "../../Components/Nav";
import SpiralDecor from "../../Components/SpiralDecor";
import { paul, theme } from "../lib";

const awards = [
  "Award1.JPEG",
  "Award2.JPEG",
  "Award3.JPEG",
  "Award4.jpg",
  "Award5.jpg",
  "Award6.JPEG",
  "Award7.JPEG",
  "Award8.JPEG",
].map((file) => `/artists/paul-doom/awards/${file}`);

const About = () => (
  <>
    <Nav active="about" />
    <div className="relative isolate overflow-x-clip">
      <SpiralDecor className="-right-20 top-96 w-72 rotate-12 opacity-[0.07] sm:w-96" />
      <SpiralDecor variant="mixed" className="-bottom-24 -left-24 w-80 -rotate-45 opacity-[0.08]" />
    <main className="artist-record mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
      <header className="artist-record-header">
        <div>
          <p className={theme.eyebrow}>Artist profile · Witching Hour</p>
          <h1 className="font-display mt-3 text-5xl font-bold leading-[0.92] tracking-tight text-stone-100 sm:text-7xl">Paul Doom</h1>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="artist-role">Tattoo artist <span>/</span> Piercer</p>
          <Image
            src="/Coffin_Skull.png"
            alt=""
            aria-hidden="true"
            width={2048}
            height={2732}
            sizes="128px"
            className="pointer-events-none w-28 shrink-0 opacity-60 invert sm:w-32"
          />
        </div>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[340px_1fr]">
        <div className="artist-portrait">
          <div className="relative aspect-4/5 overflow-hidden border border-stone-700">
            <Image src={paul.image} alt="Paul Doom" fill priority sizes="(max-width: 1024px) 90vw, 420px" className="object-cover contrast-110" />
          </div>
          <p>Artist portrait · 001</p>
        </div>

        <section className="artist-record-panel" aria-label="Paul Doom's experience and disciplines">
          <div className="grid grid-cols-2 gap-px border border-stone-700 bg-stone-700 sm:grid-cols-3">
            {[
              ["Tattooing", "20+ years"],
              ["Piercing", "20+ years"],
              ["Approach", "Custom work"],
            ].map(([label, value]) => (
              <div key={label} className="artist-stat">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>

          <dl className="artist-details mt-5">
            <div><dt>Primary disciplines</dt><dd>Horror · Neo-Traditional · Blackwork</dd></div>
            <div><dt>Secondary disciplines</dt><dd>New School · Anime · Occult</dd></div>
            <div><dt>Studio</dt><dd>Witching Hour</dd></div>
          </dl>

          <div className="mt-6 space-y-4 border-l border-purple-900/70 pl-5 text-base leading-7 text-stone-400">
            <p>Paul Lonardo, aka Paul Doom, is a tattoo artist and body piercer with more than 20 years of experience.</p>
            <p>His roots in graffiti continue to shape a style steeped in horror, neo-traditional, new school, blackwork, anime, and the occult.</p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/Booking/tattoo" className={theme.accentButton}>Discuss a tattoo</Link>
            <Link href="/Booking/piercing" className={theme.ghostButton}>Discuss a piercing</Link>
          </div>
        </section>
      </div>

      <section className="mt-12" aria-labelledby="awards-heading">
        <p className={theme.eyebrow}>Recognition · Hall of trophies</p>
        <h2 id="awards-heading" className="font-display mt-3 text-3xl font-bold tracking-tight text-stone-100 sm:text-5xl">Awards</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {awards.map((src, index) => (
            <li key={src} className="border border-stone-700 bg-stone-950 p-2 transition-colors hover:border-purple-700">
              <div className="relative aspect-3/4 overflow-hidden">
                <Image
                  src={src}
                  alt={`Award won by Paul Doom, ${index + 1} of ${awards.length}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 22vw"
                  className="object-contain"
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
    </div>
  </>
);

export default About;