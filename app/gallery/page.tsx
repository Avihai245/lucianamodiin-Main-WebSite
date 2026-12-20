import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import Reels from "@/components/Reels";
import { galleryImages, img, reels } from "@/lib/media";
import { PICKS } from "@/lib/picks";

export const metadata: Metadata = {
  title: "גלריה",
  description:
    "גלריית תמונות של לוצ'נה מודיעין: פסטות, פיצות מהטאבון, דגים, קינוחים, קוקטיילים והמסעדה עצמה.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="גלריה"
        title="הצצה ללוצ׳נה"
        lead="המטבח, המנות, האנשים והאווירה."
        image={img(PICKS.galleryHero, "")}
      />
      <section className="sec-tight" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="reels-3">
            <Reels videos={reels().slice(3, 6)} autoFirst />
          </div>
        </div>
      </section>
      <section className="sec-tight">
        <div className="wrap">
          <Gallery images={galleryImages()} />
        </div>
      </section>
    </>
  );
}
