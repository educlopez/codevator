import type { Metadata } from "next";
import soundManifest from "../../../public/sounds.json";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { SoundsContent } from "./content";

export const metadata: Metadata = pageMetadata({
  title: "Sounds — Codevator",
  description:
    "Browse and preview 15+ ambient sounds for Codevator — lo-fi beats, nature sounds, jazz, classical piano, and more. Download any sound with a single command.",
  path: "/sounds",
});

export default function SoundsPage() {
  const { sounds } = soundManifest;
  const catalog = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Codevator sounds",
    url: `${SITE_URL}/sounds`,
    numberOfItems: sounds.length,
    itemListElement: sounds.map((sound, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: sound.name,
      url: `${SITE_URL}/sounds#sound-${encodeURIComponent(sound.name)}`,
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalog).replace(/</g, "\\u003c"),
        }}
      />
      <SoundsContent sounds={sounds} />
    </>
  );
}
