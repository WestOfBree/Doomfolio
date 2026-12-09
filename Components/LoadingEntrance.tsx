"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import DoomLogo from "./DoomLogo";

interface LoadingEntranceProps {
  children: ReactNode;
}

const LoadingEntrance = ({ children }: LoadingEntranceProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<"loading" | "finishing" | "fading" | "ready">("loading");
  const isEntranceRoute = pathname === "/" || pathname === "/choose-your-path";

  useEffect(() => {
    if (!isEntranceRoute) {
      const leaveTimer = window.setTimeout(() => setPhase("ready"), 0);
      return () => window.clearTimeout(leaveTimer);
    }

    const bypassHome = pathname === "/" && sessionStorage.getItem("doom-bypass-home") === "true";
    if (bypassHome) {
      sessionStorage.removeItem("doom-bypass-home");
      const bypassTimer = window.setTimeout(() => setPhase("ready"), 0);
      return () => window.clearTimeout(bypassTimer);
    }

    const resetTimer = window.setTimeout(() => setPhase("loading"), 0);
    let minimumElapsed = false;
    let pageLoaded = document.readyState === "complete";
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const finishWhenReady = () => {
      if (!minimumElapsed || !pageLoaded || finishTimer) return;
      setPhase("finishing");
      finishTimer = setTimeout(() => {
        if (pathname === "/") router.replace("/choose-your-path");
        setPhase("fading");
        finishTimer = setTimeout(() => {
          setPhase("ready");
        }, 700);
      }, 400);
    };

    const handleLoad = () => {
      pageLoaded = true;
      finishWhenReady();
    };

    window.addEventListener("load", handleLoad);
    const minimumTimer = setTimeout(() => {
      minimumElapsed = true;
      finishWhenReady();
    }, 5000);

    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(resetTimer);
      clearTimeout(minimumTimer);
      clearTimeout(finishTimer);
    };
  }, [pathname, router, isEntranceRoute]);

  return (
    <>
      {isEntranceRoute && phase !== "ready" && (
        <div
          id="loading-screen"
          role="status"
          className={`fixed inset-0 z-[56] flex min-h-dvh flex-col items-center justify-center px-6 text-center ${
            phase === "fading"
              ? "entrance-loader-fade bg-[#100e11]"
              : "bg-[#100e11]/80 backdrop-blur-[1px]"
          }`}
        >
          <div className="relative w-full max-w-sm">
            <DoomLogo finishing={phase === "finishing"} />
          </div>
          <p className="font-display mt-2 text-2xl font-bold tracking-[0.18em] text-stone-100">PAUL DOOM</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-purple-300">Summoning the ink realm...</p>
        </div>
      )}
      <div id="site-content" className={isEntranceRoute && phase !== "ready" ? "invisible" : undefined}>
        {children}
      </div>
      <noscript>
        <style>{"#loading-screen { display: none; } #site-content { visibility: visible; }"}</style>
      </noscript>
    </>
  );
};

export default LoadingEntrance;
