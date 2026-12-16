import Image from "next/image";
import { faArrowRight,  } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import GalleryViewer from "../Components/GalleryViewer";
import { CelestialDivider, CornerOrnament, InkSpiral } from "../Components/CelestialOrnament";
import { getPortfolio, selectHomePortfolio } from "../lib/portfolio";
import { paul, theme } from "./lib";
import Nav from "@/Components/Nav";
import SpiralDecor from "../Components/SpiralDecor";

const stats = [
  ["Tattooing", "20+ years"],
  ["Piercing", "20+ years"],
  ["Approach", "Custom work"],
];

const paths = [
  { href: "/Portfolio/Tattoos", index: "I", label: "Tattoo portfolio", title: "Marks of the Unseen", text: "Horror, blackwork and neo-traditional pieces." },
  { href: "/Portfolio/Piercings", index: "II", label: "Piercing catalog", title: "Adornments", text: "Precision body piercing and curated jewelry." },
  { href: "/Artwork", index: "III", label: "Original artwork", title: "Art from the shadows", text: "Drawings and experiments from the studio." },
];

const awardPreviews = ["Award1.JPEG", "Award2.JPEG", "Award3.JPEG", "Award4.jpg"].map((file) => `/artists/paul-doom/awards/${file}`);

const SelectedWork = async () => {
  await connection();
  const pieces = selectHomePortfolio(getPortfolio("Tattoo"), getPortfolio("Piercing"));

  if (pieces.length === 0) {
    return <p className="mt-8 text-stone-400">Portfolio images will be shared here soon.</p>;
  }

  return (
    <GalleryViewer
      pieces={pieces}
      artistName="Paul Doom"
      thumbnailClassName="aspect-4/5 w-full"
      galleryGridClassName="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5"
    />
  );
};

const Home = () => (
  <>
    <Nav active="home" />

    <main id="top">
      <section className="relative isolate overflow-hidden">
        <SpiralDecor variant="mixed" className="-left-24 -top-16 w-72 -rotate-12 opacity-[0.07] sm:w-96" />
        <SpiralDecor className="-bottom-28 -right-24 w-80 rotate-12 opacity-[0.06]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1fr_380px] lg:gap-16 lg:px-10">
          <div>
            <p className={theme.eyebrow}>Tattoo artist &amp; body piercer · Witching Hour</p>
            <h1 className="font-display mt-5 text-6xl leading-[0.92] font-bold tracking-tight text-stone-100 sm:text-8xl">Ink from <span className="text-purple-400 italic">the dark.</span></h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-stone-400">Custom tattoos, body piercing, and original artwork shaped by horror, blackwork, and the strange beauty of the macabre.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/Booking/tattoo" className={theme.accentButton}>Book a consultation <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="ml-3 size-3" /></Link>
              <a href="#work" className={theme.ghostButton}>Explore the work</a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-px border border-stone-700 bg-stone-700">
              {stats.map(([label, value]) => (
                <div key={label} className="artist-stat min-h-0!">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <figure className="artist-portrait relative mx-auto w-full max-w-sm">
            <CornerOrnament className="top-5 left-5 z-10 h-16 w-16" />
            <div className="relative aspect-4/5 overflow-hidden border border-stone-700 bg-stone-900">
              <Image src={paul.image} alt="Paul Doom" fill priority sizes="(max-width: 1024px) 90vw, 380px" className="object-cover contrast-110" />
            </div>
            <figcaption className="flex items-center justify-between pt-3 text-[0.62rem] uppercase tracking-[0.14em] text-stone-400">
              <span>Paul Doom · Artist / Piercer</span>
              <Image src="/artists/paul-doom/DooM_Monster_Logo.png" alt="" aria-hidden="true" width={40} height={40} className="size-10 object-contain opacity-80" />
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="paths-heading" className="border-y border-stone-800 bg-[#100e0f]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
          <p className={theme.eyebrow}>The collection</p>
          <h2 id="paths-heading" className={theme.sectionHeading}>Choose your path.</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {paths.map(({ href, index, label, title, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="archive-notes group block h-full transition-colors hover:border-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">{index} · {label}</span>
                  <span className="font-display mt-4 block text-2xl font-bold text-stone-100">{title}</span>
                  <span className="mt-2 block text-sm leading-6 text-stone-400">{text}</span>
                  <span className="mt-6 inline-flex items-center text-xs font-bold uppercase tracking-[0.16em] text-purple-300 transition-colors group-hover:text-purple-200">
                    View <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" className="ml-2 size-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="scroll-mt-8">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-center gap-4">
              <div><p className={theme.eyebrow}>Selected work</p><h2 className={theme.sectionHeading}>Made to leave a mark.</h2></div>
              <InkSpiral className="hidden w-28 shrink-0 text-purple-300/55 sm:block lg:w-36" />
            </div>
            <a href={paul.instagram} target="_blank" rel="noopener noreferrer" className={theme.textLink}>More on Instagram <FontAwesomeIcon icon={faInstagram} aria-hidden="true" className="ml-1 size-3" /></a>
          </div>
          <div className="archive-pages mt-8">
            <Suspense fallback={<p className="text-stone-400" role="status">Loading selected work...</p>}>
              <SelectedWork />
            </Suspense>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/Portfolio/Tattoos" className={theme.ghostButton}>Full tattoo portfolio</Link>
            <Link href="/Portfolio/Piercings" className={theme.ghostButton}>Piercing catalog</Link>
          </div>
        </div>
      </section>

      <section id="about" className="relative isolate scroll-mt-8 overflow-hidden border-y border-stone-800 bg-[#131112]/80">
        <SpiralDecor variant="mixed" className="-right-24 -top-10 w-72 rotate-90 opacity-[0.08] sm:w-96" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <p className={theme.eyebrow}>The artist</p>
            <h2 className={theme.sectionHeading}>A life in ink<br />and shadow.</h2>
            <CelestialDivider className="mt-8 max-w-48" />
            <div className="mt-8 space-y-5 text-lg leading-8 text-stone-400">
              <p>Paul Lonardo, aka Paul Doom, is a tattoo artist and body piercer at Witching Hour. His roots in graffiti continue to shape custom work with a raw, street-born edge.</p>
              <p>Over 20 years, Paul has brought horror, neo-traditional, new school, blackwork, anime, and surreal imagery to every piece.</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/About" className={theme.accentButton}>Meet the artist</Link>
              <a href={paul.instagram} target="_blank" rel="noopener noreferrer" className={theme.textLink}>Instagram <FontAwesomeIcon icon={faInstagram} aria-hidden="true" className="ml-1 size-3" /></a>
              <a href={paul.tiktok} target="_blank" rel="noopener noreferrer" className={theme.textLink}>TikTok <FontAwesomeIcon icon={faTiktok} aria-hidden="true" className="ml-1 size-3" /></a>
            </div>
          </div>

          <div className="artist-record-panel self-start">
            <p className="archive-notes-title">Award-winning work</p>
            <ul className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
              {awardPreviews.map((src, index) => (
                <li key={src} className="border border-stone-700 bg-stone-950 p-1">
                  <div className="relative aspect-3/4">
                    <Image src={src} alt={`Award won by Paul Doom, ${index + 1} of ${awardPreviews.length}`} fill loading="lazy" sizes="(max-width: 640px) 20vw, 140px" className="object-contain" />
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/About#awards-heading" className={`${theme.textLink} mt-5 inline-block text-sm`}>See all awards</Link>
          </div>
        </div>
      </section>

      <section id="booking" className="scroll-mt-8 overflow-hidden bg-purple-950/25">
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10">
          <Image
            src="/Black_Ink_Spiral_with_Splatter_2.png"
            alt=""
            aria-hidden="true"
            width={1317}
            height={1194}
            sizes="320px"
            className="pointer-events-none absolute right-8 top-1/2 hidden w-80 -translate-y-1/2 rotate-12 opacity-20 invert lg:block"
          />
          <p className={theme.eyebrow}>Start a conversation</p>
          <h2 className={theme.sectionHeading}>Have a vision?</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">Share your idea and the details you have in mind. A request is for consultation only and does not confirm an appointment.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/Booking/tattoo" className={theme.accentButton}>Tattoo consultation</Link>
            <Link href="/Booking/piercing" className={theme.ghostButton}>Piercing consultation</Link>
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-stone-800 px-6 py-8 text-center text-xs uppercase tracking-[0.16em] text-stone-500">Paul Doom <span className="mx-2 text-purple-400">✦</span> Tattoo artist &amp; piercer</footer>
  </>
);

export default Home;
