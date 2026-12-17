import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { VideoEmbed } from "@/components/VideoEmbed";
import { site } from "@/content/site";
import { getWork, works } from "@/content/works";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);

  if (!work) return {};

  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/works/${work.slug}`,
      title: `${work.title} | ${site.name}`,
      description: work.summary,
      images: [work.cover?.src ?? "/images/og-image.png"],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWork(slug);

  if (!work) notFound();

  /** VisualArtwork schema so the piece itself is indexable, not just the page. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: work.title,
    description: work.summary,
    artform: "Sədəf işləmə (mother-of-pearl inlay)",
    ...(work.materials ? { artMedium: work.materials } : {}),
    ...(work.year ? { dateCreated: String(work.year) } : {}),
    ...(work.cover ? { image: `${site.url}${work.cover.src}` } : {}),
    creator: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col gap-[100px] pt-[60px] pb-[150px] xl:gap-[150px] xl:pt-[100px]">
        <article className="flex flex-col gap-[50px]">
          <Reveal>
            <h1 className="type-h2 max-w-[900px] text-ink">{work.title}</h1>
          </Reveal>

          {work.blocks.map((block, index) =>
            block.type === "text" && index === 0 && work.introVideo ? (
              // Opening text with the master's own explanation video beside it.
              <div
                key={index}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-[60px]"
              >
                <div className="flex flex-col gap-5">
                  {block.body.map((paragraph, i) => (
                    <p key={i} className="type-body">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <figure className="mx-auto flex w-full max-w-[340px] flex-col gap-3">
                  <VideoEmbed
                    src={work.introVideo.src}
                    title={work.introVideo.title}
                    portrait={work.introVideo.portrait}
                  />
                  {work.introVideo.caption ? (
                    <figcaption className="type-body text-center">
                      {work.introVideo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </div>
            ) : block.type === "text" ? (
              <div key={index} className="flex max-w-[900px] flex-col gap-5">
                {block.heading ? (
                  <h2 className="type-h3 pt-6 text-ink">{block.heading}</h2>
                ) : null}
                {block.quote ? (
                  <blockquote className="flex flex-col gap-5 border-l-2 border-ink/40 pl-6 italic">
                    {block.body.map((paragraph, i) => (
                      <p key={i} className="type-body">
                        {paragraph}
                      </p>
                    ))}
                  </blockquote>
                ) : (
                  block.body.map((paragraph, i) => (
                    <p key={i} className="type-body">
                      {paragraph}
                    </p>
                  ))
                )}
                {block.link ? (
                  <a
                    href={block.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-body text-ink underline underline-offset-4 transition-colors hover:text-white"
                  >
                    {block.link.label} ↗
                  </a>
                ) : null}
              </div>
            ) : (
              <div
                key={index}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:gap-[25px]"
              >
                {block.images.map((image, i) => (
                  <Reveal
                    key={image.src}
                    delay={i * 0.08}
                    className={
                      image.width > image.height * 1.6 ||
                      (block.images.length === 1 && image.width > image.height)
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <div className="relative">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="h-auto w-full object-cover"
                      />
                      {image.overlay ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={image.overlay}
                          alt=""
                          aria-hidden
                          className="pointer-events-none absolute inset-0 h-full w-full"
                        />
                      ) : null}
                    </div>
                  </Reveal>
                ))}
              </div>
            ),
          )}
        </article>

        <ContactSection heading="Contact" />
      </div>
    </div>
  );
}
