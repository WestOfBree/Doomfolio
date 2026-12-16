import { connection } from "next/server";
import { getPortfolio } from "../lib/portfolio";
import type { PortfolioCategory } from "../lib/portfolio";
import GalleryViewer from "./GalleryViewer";

type PortfolioGalleryProps = {
  category: PortfolioCategory;
  galleryGridClassName: string;
};

const PortfolioGallery = async ({ category, galleryGridClassName }: PortfolioGalleryProps) => {
  await connection();

  return (
    <GalleryViewer
      pieces={getPortfolio(category)}
      artistName="Paul Doom"
      thumbnailClassName="aspect-4/5 w-full"
      thumbnailFit="contain"
      galleryGridClassName={galleryGridClassName}
    />
  );
};

export default PortfolioGallery;
