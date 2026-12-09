import Link from "next/link";
import Nav from "../../../Components/Nav";
import GalleryViewer from "../../../Components/GalleryViewer";
import { portfolio, theme } from "../../lib";

const Tattoos = () => (
  <>
    <Nav active="tattoos" />
    <main className="spellbook-shell mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
      <header className="spellbook-header">
        <div>
          <p className={theme.eyebrow}>Liber Atramentum · Vol. XX</p>
          <h1 className="font-display mt-4 text-5xl font-bold leading-[0.92] tracking-tight text-[#2a1915] sm:text-7xl">Marks of the<br /><span className="italic">Hidden Realms</span></h1>
        </div>
        <div className="spellbook-seal" aria-hidden="true">
          <span>PD</span>
        </div>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_260px]">
        <div className="spellbook-pages">
          <GalleryViewer
            pieces={portfolio}
            artistName="Paul Doom"
            thumbnailClassName="aspect-square w-full sepia-[.15] contrast-125"
            galleryGridClassName="grid grid-cols-2 gap-3 sm:gap-5"
          />
        </div>

        <aside className="spellbook-ledger">
          <p className="ledger-title">Disciplines</p>
          <dl className="mt-5 space-y-5">
            <div><dt>Inkcraft</dt><dd>20+ years</dd></div>
            <div><dt>Primary forms</dt><dd>Horror · Blackwork · Neo-Traditional</dd></div>
            <div><dt>Current status</dt><dd>Accepting visions</dd></div>
          </dl>
          <Link href="/Booking/tattoo" className="ledger-button">Begin an inscription</Link>
        </aside>
      </div>
    </main>
  </>
);

export default Tattoos;