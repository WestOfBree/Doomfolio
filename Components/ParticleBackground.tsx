"use client";

import Particles, { type ParticlesProps } from "./Particles";

type ParticleBackgroundProps = Omit<ParticlesProps, "className" | "style">;

const ParticleBackground = (props: ParticleBackgroundProps) => (
  <Particles
    {...props}
    className="pointer-events-none"
  />
);

export default ParticleBackground;
