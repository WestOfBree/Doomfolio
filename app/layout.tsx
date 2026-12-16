import type { Metadata } from "next";
import { ViewTransition } from "react";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import LoadingEntrance from "../Components/LoadingEntrance";
import ParticleBackground from "../Components/ParticleBackground";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Paul Doom | Tattoo Artist & Piercer",
  description: "Explore the work of Paul Doom, tattoo artist and body piercer, and request an appointment.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable)}>
    <body className="relative min-h-full isolate">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <ParticleBackground
          particleColors={["#6b21a8", "#a855f7", "#aaa2a0"]}
          particleCount={180}
          particleSpread={7}
          speed={0.1}
          particleBaseSize={75}
          glow={0.25}
          twinkle={0.35}
          moveParticlesOnHover
          hoverEffect="repel"
          sizeRandomness={1.45}
          depthOfField={0.25}
          hoverRadius={85}
          clickBurst={false}
        />
      </div>
      <div className="relative z-10">
        <LoadingEntrance>
          <ViewTransition default="page-fade">{children}</ViewTransition>
        </LoadingEntrance>
      </div>
    </body>
  </html>
);

export default RootLayout;
