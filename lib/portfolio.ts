import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { PortfolioPiece } from "../app/lib";

export type PortfolioCategory = "Tattoo" | "Piercing";

const portfolioPath = "/artists/paul-doom/portfolio";

export const portfolioFromFilenames = (filenames: string[], category: PortfolioCategory): PortfolioPiece[] => {
  const pattern = new RegExp(`^${category} \\((\\d+)\\)\\.(?:jpe?g|png|webp|avif)$`, "i");
  return filenames
    .flatMap((filename) => {
      const match = pattern.exec(filename);
      return match ? [{ filename, number: match[1] }] : [];
    })
    .sort((a, b) => Number(a.number) - Number(b.number))
    .map(({ filename, number }) => ({
      src: `${portfolioPath}/${filename}`,
      alt: `${category} portfolio image ${number} by Paul Doom`,
    }));
};

export const getPortfolio = (category: PortfolioCategory): PortfolioPiece[] => {
  const directory = join(process.cwd(), "public", "artists", "paul-doom", "portfolio");
  return portfolioFromFilenames(readdirSync(directory), category).map((piece) => {
    const filename = piece.src.slice(portfolioPath.length + 1);
    const version = createHash("sha256").update(readFileSync(join(directory, filename))).digest("hex");
    return { ...piece, src: `${piece.src}?v=${version}` };
  });
};

const shuffle = <T>(items: T[]): T[] => {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
};

export const selectHomePortfolio = (tattoos: PortfolioPiece[], piercings: PortfolioPiece[]): PortfolioPiece[] => {
  const tattooPool = shuffle(tattoos);
  const piercingPool = shuffle(piercings);
  const featured = [tattooPool.pop(), piercingPool.pop()].filter((piece): piece is PortfolioPiece => piece !== undefined);
  return shuffle([...featured, ...shuffle([...tattooPool, ...piercingPool]).slice(0, 9 - featured.length)]);
};
