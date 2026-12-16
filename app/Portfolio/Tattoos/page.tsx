import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BackToTop from "../../../Components/BackToTop";
import Nav from "../../../Components/Nav";
import SpiralDecor from "../../../Components/SpiralDecor";
import PortfolioGallery from "../../../Components/PortfolioGallery";
import { theme } from "../../lib";

const Tattoos = () => (
  <>
    <div id="top" tabIndex={-1} className="focus:outline-none" />
    <Nav active="tattoos" />
    <div className="relative isolate overflow-x-clip">
      <SpiralDecor className="-right-24 top-64 w-80 rotate-12 opacity-[0.07]" />
      <SpiralDecor variant="mixed" className="-bottom-24 -left-28 w-96 -rotate-45 opacity-[0.07]" />
    <main className="tattoo-archive mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
      <header className="archive-header">
        <div>
          <p className={theme.eyebrow}>Tattoo portfolio · Paul Doom</p>
          <h1 className="font-display mt-4 text-5xl font-bold leading-[0.92] tracking-tight text-stone-100 sm:text-7xl">Marks of the<br /><span className="text-purple-300 italic">Unseen</span></h1>
        </div>
        <div aria-hidden="true">
          <Image
            src="/artists/paul-doom/DooM_Monster_Logo.png"
            alt="Paul Doom Seal"
            width={100}
            height={100}
            className="object-cover"
          />
        </div>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_260px]">
        <div className="archive-pages">
          <Suspense fallback={<p className="text-stone-400" role="status">Loading portfolio...</p>}>
            <PortfolioGallery category="Tattoo" galleryGridClassName="grid grid-cols-3 gap-3 sm:gap-5" />
          </Suspense>
        </div>

        <aside className="archive-notes">
          <p className="archive-notes-title">Disciplines</p>
          <dl className="mt-5 space-y-5">
            <div><dt>Experience</dt><dd>20+ years</dd></div>
            <div><dt>Primary forms</dt><dd>Horror · Blackwork · Neo-Traditional</dd></div>
            <div><dt>Availability</dt><dd>Accepting inquiries</dd></div>
          </dl>
          <Link href="/Booking/tattoo" className="archive-cta">Request a consultation</Link>
          <Image
            src="/Doom_Corner_Accent.png"
            alt=""
            aria-hidden="true"
            width={2064}
            height={2752}
            sizes="220px"
            className="pointer-events-none mx-auto mt-4 w-44 opacity-50 invert"
          />
        </aside>
      </div>
    </main>
    </div>
    <BackToTop />
  </>
);

export default Tattoos;