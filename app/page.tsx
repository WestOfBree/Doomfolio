import Image from "next/image";
import Link from "next/link";
import GalleryViewer from "../Components/GalleryViewer";
import { CelestialDivider, CornerOrnament } from "../Components/CelestialOrnament";
import { paul, portfolio, theme } from "./lib";
import Nav from "@/Components/Nav";
const Home = () => (
    <>
    <header className="border-b border-stone-800">
<Nav active="home" />
    </header>

    <main id="top">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <p className={theme.eyebrow}>Tattoo artist &amp; keeper of relics</p>
          <h1 className="font-display mt-5 text-6xl leading-[0.92] font-bold tracking-tight text-stone-100 sm:text-8xl">Mark the flesh. <span className="text-purple-300">Keep the legend.</span></h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-stone-400">Custom tattoos, sinister piercings, and strange art forged for adventurers, outsiders, and creatures of the night.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#work" className={theme.accentButton}>Enter the archives <span aria-hidden="true" className="ml-3">↗</span></a>
            <a href="#booking" className={theme.ghostButton}>Send a summon</a>
          </div>
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Horrorcraft <span className="mx-2 text-purple-400">✦</span> Blackwork <span className="mx-2 text-purple-400">✦</span> Neo-traditional</p>
        </div>
        <div className="relative mx-auto w-full max-w-lg border border-stone-700 bg-stone-900 p-3">
          <CornerOrnament className="top-5 left-5 z-10 h-16 w-16" />
          <div className="relative aspect-4/5 overflow-hidden bg-stone-800">
            <Image src={paul.image} alt="Paul Doom" fill priority sizes="(max-width: 1024px) 90vw, 500px" className="object-cover" />
          </div>
          <div className="flex items-center justify-between px-2 py-4 text-xs font-bold uppercase tracking-[0.2em] text-stone-400">
            <span>Paul Doom</span><span className="text-purple-300">Artist / Piercer</span>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-8 border-y border-stone-800 bg-stone-900/40">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className={theme.eyebrow}>Recovered relics from the workshop</p><h2 className={theme.sectionHeading}>Marks worthy of legend.</h2></div>
            <a href={paul.instagram} target="_blank" rel="noopener noreferrer" className={theme.textLink}>More on Instagram <span aria-hidden="true">↗</span></a>
          </div>
          <GalleryViewer
            pieces={portfolio}
            artistName="Paul Doom"
            thumbnailClassName="aspect-square w-full"
            galleryGridClassName="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5"
          />
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-8 gap-10 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div><p className={theme.eyebrow}>Meet the keeper</p><h2 className={theme.sectionHeading}>The tale behind<br />the sigils.</h2><CelestialDivider className="mt-8 max-w-48" /></div>
        <div className="space-y-5 text-lg leading-8 text-stone-400">
          <p>Paul Lonardo, aka Paul Doom, is the keeper of Witching Hour and a tattoo artist and body piercer. His roots in graffiti continue to shape custom work forged with skull, spell, and street-born grit.</p>
          <p>With over 20 years of tattooing and piercing, Paul brings horror, neo-traditional, new school, blackwork, anime, and witchy oddities to every piece.</p>
          <div className="flex flex-wrap gap-6 pt-3">
            <a href={paul.instagram} target="_blank" rel="noopener noreferrer" className={theme.textLink}>Instagram ↗</a>
            <a href={paul.tiktok} target="_blank" rel="noopener noreferrer" className={theme.textLink}>TikTok ↗</a>
          </div>
        </div>
      </section>

      <section id="booking" className="scroll-mt-8 border-t border-stone-800 bg-purple-950/20">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
          <p className={theme.eyebrow}>Begin a new quest</p>
          <h2 className={theme.sectionHeading}>Have a vision?</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">Describe the creature, sigil, or relic you imagine. Sending a request opens the door; it does not bind an appointment.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/Booking/tattoo" className={theme.accentButton}>Begin a tattoo quest</Link>
            <Link href="/Booking/piercing" className={theme.ghostButton}>Begin a piercing quest</Link>
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-stone-800 px-6 py-8 text-center text-xs uppercase tracking-[0.16em] text-stone-500">Paul Doom <span className="mx-2 text-purple-400">✦</span> Tattoo &amp; piercing guild</footer>
    </>
);

export default Home;
