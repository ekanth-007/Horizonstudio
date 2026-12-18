import React, { Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

const GallerySection = React.lazy(() => import("./GallerySection.jsx"));

export default function GalleryPage() {
  const { data } = useOutletContext();

  return (
    <>
      <PageHero
        variant="studio"
        label="Visual archive"
        title="Moments on"
        titleEm="site & structure"
        subtitle="A curated look at craftsmanship, milestones, and the atmosphere we bring to every build."
      />
      <Suspense
        fallback={
          <div style={{ padding: "4rem", textAlign: "center", background: "#ffffff", color: "#58554b" }}>
            Loading gallery…
          </div>
        }
      >
        <GallerySection gallery={data.gallery} />
      </Suspense>
    </>
  );
}
