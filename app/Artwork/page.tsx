import Image from "next/image";
import Nav from "../../Components/Nav";
import SpiralDecor from "../../Components/SpiralDecor";
import { theme } from "../lib";

const Artwork = () => (
  <>
    <Nav active="artwork" />
    <div className="relative isolate overflow-x-clip">
      <SpiralDecor className="-right-24 top-40 w-80 rotate-12 opacity-[0.07]" />
      <SpiralDecor variant="mixed" className="-bottom-20 -left-24 w-72 -rotate-30 opacity-[0.08]" />
    <main className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className={theme.eyebrow}>Beyond the needle</p>
          <h1 className="font-display mt-5 text-5xl font-bold tracking-tight text-stone-100 sm:text-7xl">Art from the shadows.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-400">Drawings and visual experiments from the studio of Paul Doom.</p>
        </div>
        <Image
          src="/Eye_Monster.png"
          alt=""
          aria-hidden="true"
          width={2048}
          height={2732}
          sizes="(max-width: 640px) 96px, 192px"
          className="pointer-events-none hidden w-48 shrink-0 opacity-60 invert sm:block"
        />
      </div>
      <p className="mt-10 text-stone-400">Original artwork will be shared here soon.</p>
    </main>
    </div>
  </>
);

export default Artwork;