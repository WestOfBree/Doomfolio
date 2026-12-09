import Link from "next/link";
import Nav from "../../../Components/Nav";
import { theme } from "../../lib";

const Piercings = () => (
  <>
    <Nav active="piercings" />
    <main className="armory-shell mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10">
      <p className={theme.eyebrow}>The Piercing Reliquary · Workshop Register</p>
      <h1 className="font-display mt-5 text-5xl font-bold tracking-tight text-stone-100 sm:text-7xl">Choose your relic.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[#c3b58e]">Consult the register, examine each armory station, and summon a fitting with Paul.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { area: "Ear", rune: "I", note: "Helix · Conch · Septum" },
          { area: "Face", rune: "II", note: "Nostril · Brow · Lip" },
          { area: "Body", rune: "III", note: "Navel · Nipple · Surface" },
        ].map((item) => (
          <article key={item.area} className="armory-rack">
            <span className="armory-rune" aria-hidden="true">{item.rune}</span>
            <div className="armory-weapon" aria-hidden="true">
              <span />
              <i />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c4ad72]">{item.area} station</p>
            <p className="mt-3 text-sm text-stone-400">{item.note}</p>
            <p className="mt-5 border-t border-[#6f6040]/50 pt-4 text-xs uppercase tracking-[0.16em] text-stone-500">Consultation required</p>
          </article>
        ))}
      </div>
      <div className="mt-10">
        <Link href="/Booking/piercing" className={theme.accentButton}>Request a relic fitting</Link>
      </div>
    </main>
  </>
);

export default Piercings;