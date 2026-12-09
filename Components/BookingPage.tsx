import Link from "next/link";
import BookingForm from "./BookingForm";
import { theme } from "../app/lib";
import type { ServiceType } from "../app/lib";


interface BookingPageProps {
  serviceType: ServiceType;
}

const BookingPage = ({ serviceType }: BookingPageProps) => (
  <main className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
    <Link href="/#booking" className={theme.textLink}>← Return to the guild hall</Link>
    <div className="mb-10 mt-12">
      <p className={theme.eyebrow}>Send your summon to Paul Doom</p>
      <h1 className={theme.sectionHeading}>{serviceType === "tattoo" ? "Tattoo" : "Piercing"} quest request</h1>
      <p className="mt-5 max-w-2xl leading-7 text-stone-400">Describe the mark you seek. The crew will be in touch when it is time to begin the ritual.</p>
    </div>
    <BookingForm serviceType={serviceType} />
  </main>
);

export default BookingPage;
