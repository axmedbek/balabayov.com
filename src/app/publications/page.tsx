import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContactSection } from "@/components/ContactSection";
import { ProseBlocks } from "@/components/ProseBlocks";
import { Reveal } from "@/components/Reveal";
import { externalFeatures, publicationsIntro } from "@/content/pages";
import { publications } from "@/content/publications";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Nəşrlər",
  description:
    "Balabəy Balabəyov haqqında 90-cı illərdən bəri qorunan qəzet və jurnal məqalələri, televiziya süjetləri və beynəlxalq istinadlar.",
  alternates: { canonical: "/publications" },
  openGraph: {
    url: `${site.url}/publications`,
    title: `Nəşrlər | ${site.name}`,
    description:
      "Balabəy Balabəyov haqqında qəzet və jurnal məqalələri, televiziya süjetləri.",
    images: ["/images/og-image.png"],
  },
};

export default function PublicationsPage() {
  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <div className="flex flex-col gap-[100px] pt-[60px] pb-[150px] xl:gap-[150px] xl:pt-[100px]">
        <section className="flex flex-col gap-[50px]">
          <div className="flex max-w-[900px] flex-col gap-5">
            <Reveal>
              <h1 className="type-h2 text-ink">Nəşrlər</h1>
            </Reveal>
            <ProseBlocks blocks={publicationsIntro} />
          </div>

          <div className="grid grid-cols-1 gap-[50px] md:grid-cols-2">
            {publications.map((publication, index) => (
              <Reveal key={publication.slug} delay={index * 0.08}>
                <article className="flex h-full flex-col gap-5">
                  <Link
                    href={`/publications/${publication.slug}`}
                    className="group block overflow-hidden"
                  >
                    <Image
                      src={publication.cover.src}
                      alt={publication.cover.alt}
                      width={publication.cover.width}
                      height={publication.cover.height}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-2">
                    <h2 className="type-h3 text-ink">
                      <Link
                        href={`/publications/${publication.slug}`}
                        className="transition-colors hover:text-white"
                      >
                        {publication.title}
                      </Link>
                    </h2>
                    <p className="type-body">{publication.dateLabel}</p>
                    {publication.outlet ? (
                      <p className="type-body">&ldquo;{publication.outlet}&rdquo;</p>
                    ) : publication.byline ? (
                      <p className="type-body">{publication.byline}</p>
                    ) : null}

                    <Link
                      href={`/publications/${publication.slug}`}
                      className="type-nav mt-2 inline-flex w-fit items-center gap-2 text-ink underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      Ətraflı oxu
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Externally hosted features */}
        <section className="flex flex-col gap-[50px]">
          {externalFeatures.map((feature, index) => (
            <Reveal key={feature.sourceHref} delay={index * 0.08}>
              <article className="flex flex-col gap-5">
                <h2 className="type-h3 text-ink">{feature.title}</h2>

                {feature.media.kind === "embed" ? (
                  <div className="relative aspect-video w-full bg-black">
                    <iframe
                      src={feature.media.src}
                      title={feature.media.alt}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      loading="lazy"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <Image
                    src={feature.media.src}
                    alt={feature.media.alt}
                    width={feature.media.width}
                    height={feature.media.height}
                    sizes="100vw"
                    className="h-auto w-full object-cover"
                  />
                )}

                <p className="type-body">
                  Mənbə:{" "}
                  <a
                    href={feature.sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    {feature.sourceLabel}
                  </a>
                </p>
              </article>
            </Reveal>
          ))}
        </section>

        <ContactSection />
      </div>
    </div>
  );
}
