import type { Metadata } from "next";

import { ContactSection } from "@/components/ContactSection";
import { ProseBlocks } from "@/components/ProseBlocks";
import { Reveal } from "@/components/Reveal";
import { biography } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Tərcümeyi-hal",
  description:
    "Balabəy Balabəyovun tərcümeyi-halı: erkən həyatı, sənətkarlıq yolu, beynəlxalq nailiyyətləri və sədəf işləmə sənətindəki mirası.",
  alternates: { canonical: "/biography" },
  openGraph: {
    type: "profile",
    url: `${site.url}/biography`,
    title: `Tərcümeyi-hal | ${site.name}`,
    description:
      "Balabəy Balabəyovun tərcümeyi-halı: erkən həyatı, sənətkarlıq yolu və beynəlxalq nailiyyətləri.",
    images: ["/images/og-image.png"],
  },
};

export default function BiographyPage() {
  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <div className="flex flex-col gap-[100px] pt-[60px] pb-[150px] xl:gap-[150px] xl:pt-[100px]">
        <article className="flex max-w-[900px] flex-col gap-5">
          <Reveal>
            <h1 className="type-h2 text-ink">Tərcümeyi-hal</h1>
          </Reveal>

          <ProseBlocks blocks={biography} />
        </article>

        <ContactSection heading="Contact" />
      </div>
    </div>
  );
}
