import type { Metadata } from "next";
import LoadingEntrance from "../Components/LoadingEntrance";
import ParticleBackground from "../Components/ParticleBackground";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Paul Doom | Tattoo Artist & Piercer",
  description: "Explore the work of Paul Doom, tattoo artist and body piercer, and request an appointment.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable)}>
    <body className="relative min-h-full isolate">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <ParticleBackground
          particleColors={["#521889", "#a855f7", "#ffffff"]}
          particleCount={400}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={150}
          glow={0.5}
          twinkle={0.6}
          moveParticlesOnHover
          hoverEffect="repel"
          sizeRandomness={1.45}
          depthOfField={0.55}
          hoverRadius={85}
          clickBurst={false}
        />
      </div>
      <div className="relative z-10">
        <LoadingEntrance>{children}</LoadingEntrance>
      </div>
    </body>
  </html>
);

export default RootLayout;
