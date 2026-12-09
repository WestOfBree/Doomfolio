import Nav from "../../Components/Nav";
import GalleryViewer from "../../Components/GalleryViewer";
import { portfolio, theme } from "../lib";

const Artwork = () => (
  <>
    <Nav active="artwork" />
    <main className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10">
      <p className={theme.eyebrow}>Beyond the needle</p>
      <h1 className="font-display mt-5 text-5xl font-bold tracking-tight text-stone-100 sm:text-7xl">The artificer&apos;s vault.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-400">Drawings and visual experiments hauled from the shadowed workshop of Paul Doom.</p>
      <GalleryViewer
        pieces={portfolio}
        artistName="Paul Doom"
        thumbnailClassName="aspect-square w-full"
        galleryGridClassName="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5"
      />
    </main>
  </>
);

export default Artwork;