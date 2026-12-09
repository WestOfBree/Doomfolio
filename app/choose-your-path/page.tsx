"use client";

import { useState } from "react";
import Link from "next/link";
import { MorphingText } from "@/Components/morphing-text"

interface AdventurePath {
  title: string;
  detail: string;
  href: string;
  mark: string;
}

const adventurePaths: AdventurePath[] = [
  {
    title: "Inkwork Armory",
    detail: "View the tattoo grimoire",
    href: "/Portfolio/Tattoos",
    mark: "I",
  },
  {
    title: "Shiny Relic Vault",
    detail: "View piercings and adornments",
    href: "/Portfolio/Piercings",
    mark: "II",
  },
  {
    title: "Artist's Study",
    detail: "Explore personal artwork",
    href: "/Artwork",
    mark: "III",
  },
  {
    title: "Enter the Guild",
    detail: "Submit a booking",
    href: "/Booking/tattoo",
    mark: "IV",
  },
];

interface EntranceDoorProps {
  path: AdventurePath;
}

const EntranceDoor = ({ path }: EntranceDoorProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={path.href}
      aria-label={`${path.title}: ${path.detail}`}
      className="entrance-door group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
    <svg aria-hidden="true" viewBox="0 0 180 260" className="h-full w-full">
      <path d="M24 238V82C24 43 50 20 90 20s66 23 66 62v156Z" className="entrance-door-frame" />
      <path d="M40 238V88c0-30 20-49 50-49s50 19 50 49v150Z" className="entrance-door-panel" />
      <path d="M90 39v199M40 88h100M40 176h100" className="entrance-door-lines" />
      <circle cx="90" cy="132" r="12" className="entrance-door-seal" />
      <path d="M90 120l4 8 9 4-9 4-4 8-4-8-9-4 9-4Z" className="entrance-door-glyph" />
      <circle cx="123" cy="160" r="4" className="entrance-door-knob" />
    </svg>
    <span className="entrance-door-label">
      <span className="entrance-door-mark">{path.mark}</span>
      <span className="entrance-door-title">
        <MorphingText texts={[path.title, path.detail]} active={isHovered} />
      </span>

    </span>
    </Link>
  );
};

const ChooseYourPath = () => {
  const bypassToHome = () => {
    sessionStorage.setItem("doom-bypass-home", "true");
  };

  return (
    <main className="fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-y-auto px-5 py-10">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="adventure-heading"
        className="relative z-10 w-full max-w-6xl"
      >
        <p className="entrance-kicker">Choose thy threshold</p>
        <h1 id="adventure-heading" className="font-display mt-4 text-4xl font-bold tracking-tight text-stone-100 sm:text-6xl">
          Which door calls to you?
        </h1>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {adventurePaths.map((path) => (
            <EntranceDoor key={path.href} path={path} />
          ))}
          <div className="col-span-2 flex justify-end sm:col-span-4">
            <Link
              href="/"
              onClick={bypassToHome}
              className="cursor-pointer text-center text-stone-400 transition-colors hover:text-purple-300 active:text-purple-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
            >
              Just give me the homepage...
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ChooseYourPath;
