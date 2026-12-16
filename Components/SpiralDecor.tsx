import Image from "next/image";

interface SpiralDecorProps {
  variant?: "solid" | "mixed";
  className?: string;
}

const sources = {
  solid: "/Black_Ink_Spiral_with_Splatter_2.png",
  mixed: "/Black_and_White_Ink_Spiral_with_Splatter_2.png",
};

// Decorative ink spiral; the parent must be `relative isolate`. Size, position, rotation and opacity come from className.
const SpiralDecor = ({ variant = "solid", className = "" }: SpiralDecorProps) => (
  <Image
    src={sources[variant]}
    alt=""
    aria-hidden="true"
    width={1317}
    height={1194}
    sizes="320px"
    className={`pointer-events-none absolute -z-10 select-none invert ${className}`}
  />
);

export default SpiralDecor;
