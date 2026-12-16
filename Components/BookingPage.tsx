import Link from "next/link";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import BookingForm from "./BookingForm";
import { theme } from "../app/lib";
import type { ServiceType } from "../app/lib";


interface BookingPageProps {
  serviceType: ServiceType;
}

const BookingPage = ({ serviceType }: BookingPageProps) => (
  <main className="mx-auto max-w-5xl px-6 py-12 sm:py-20">
    <Link href="/#home" className={theme.textLink}><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" className="mr-2 size-3" />Return to the home page</Link>
    <div className="mb-10 mt-12">
      <p className={theme.eyebrow}>Consultation request · Paul Doom</p>
      <h1 className={theme.sectionHeading}>{serviceType === "tattoo" ? "Tattoo" : "Piercing"} consultation</h1>
      <p className="mt-5 max-w-2xl leading-7 text-stone-400">Share a few details about what you have in mind. Paul will be in touch to discuss next steps.</p>
    </div>
    <BookingForm serviceType={serviceType} />
  </main>
);

export default BookingPage;
