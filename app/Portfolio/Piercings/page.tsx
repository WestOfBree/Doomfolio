import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import BackToTop from "../../../Components/BackToTop";
import Nav from "../../../Components/Nav";
import SpiralDecor from "../../../Components/SpiralDecor";
import PortfolioGallery from "../../../Components/PortfolioGallery";
import { theme } from "../../lib";

const Piercings = () => (
  <>
    <div id="top" tabIndex={-1} className="focus:outline-none" />
    <Nav active="piercings" />
    <div className="relative isolate overflow-x-clip">
      <SpiralDecor variant="mixed" className="-left-28 top-72 w-80 rotate-45 opacity-[0.07]" />
      <SpiralDecor className="-bottom-24 -right-24 w-96 -rotate-12 opacity-[0.07]" />
    <main className="piercing-catalog mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className={theme.eyebrow}>Piercing · Witching Hour</p>
          <h1 className="font-display mt-5 text-5xl font-bold tracking-tight text-stone-100 sm:text-7xl">Piercing, with intention.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-400">Explore piercing placements and get in touch to discuss a safe, considered fitting with Paul.</p>
        </div>
        <Image
          src="/nails.png"
          alt=""
          aria-hidden="true"
          width={2064}
          height={2752}
          sizes="(max-width: 640px) 80px, 176px"
          className="pointer-events-none hidden w-44 shrink-0 opacity-70 sm:block"
        />
      </div>
          <div className="mt-10">
        <Link href="/Booking/piercing" className={theme.accentButton}>Request a piercing consultation</Link>
      </div>
      <section className="mt-16" aria-labelledby="piercing-gallery-heading">
        <h2 id="piercing-gallery-heading" className={theme.sectionHeading}>Piercing portfolio.</h2>
        <div className="mt-8">
          <Suspense fallback={<p className="text-stone-400" role="status">Loading portfolio...</p>}>
            <PortfolioGallery category="Piercing" galleryGridClassName="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5" />
          </Suspense>
        </div>
      </section>
    </main>
    </div>
    <BackToTop />
  </>
);

export default Piercings;