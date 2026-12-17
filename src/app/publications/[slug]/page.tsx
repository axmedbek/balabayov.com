import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ContactSection } from "@/components/ContactSection";
import { ProseText } from "@/components/ProseBlocks";
import { Reveal } from "@/components/Reveal";
import { getPublication, publications } from "@/content/publications";
import { site } from "@/content/site";

export function generateStaticParams() {
  return publications.map((publication) => ({ slug: publication.slug }));
}

/** First paragraph of the article, trimmed for use as a meta description. */
function excerpt(slug: string): string {
  const publication = getPublication(slug);
  const first = publication?.blocks.find((b) => b.type === "paragraph");
  if (!first || first.type !== "paragraph") return site.descriptionAz;
  return first.text.length > 160
    ? `${first.text.slice(0, 157)}…`
    : first.text;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublication(slug);

  if (!publication) return {};

  const description = excerpt(slug);

  return {
    title: publication.title,
    description,
    alternates: { canonical: `/publications/${publication.slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/publications/${publication.slug}`,
      title: `${publication.title} | ${site.name}`,
      description,
      images: [publication.cover.src],
    },
  };
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const publication = getPublication(slug);

  if (!publication) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: publication.title,
    description: excerpt(slug),
    image: `${site.url}${publication.cover.src}`,
    ...(publication.byline
      ? { author: { "@type": "Person", name: publication.byline } }
      : {}),
    ...(publication.outlet
      ? { publisher: { "@type": "Organization", name: publication.outlet } }
      : {}),
    about: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col gap-[100px] pt-[60px] pb-[150px] xl:gap-[150px] xl:pt-[100px]">
        <article className="flex flex-col gap-8">
          <Reveal>
            <header className="flex max-w-[900px] flex-col gap-3">
              <h1 className="type-h2 text-ink">{publication.title}</h1>
              <p className="type-body">
                {publication.dateLabel}
                {publication.outlet ? <> | &ldquo;{publication.outlet}&rdquo;</> : null}
                {publication.byline ? ` | ${publication.byline}` : ""}
              </p>
            </header>
          </Reveal>

          <div className="flex flex-col gap-5">
            {publication.blocks.map((block, index) => {
              switch (block.type) {
                case "heading":
                  return (
                    <h2 key={index} className="type-h3 max-w-[900px] pt-6 text-ink">
                      {block.text}
                    </h2>
                  );

                case "paragraph":
                  return (
                    <p key={index} className="type-body max-w-[900px]">
                      <ProseText text={block.text} links={block.links} />
                    </p>
                  );

                case "image":
                  return (
                    <Reveal key={index} className="py-4">
                      <Image
                        src={block.image.src}
                        alt={block.image.alt}
                        width={block.image.width}
                        height={block.image.height}
                        sizes={block.image.centered ? "420px" : "100vw"}
                        className={
                          block.image.centered
                            ? "mx-auto h-auto w-full max-w-[420px]"
                            : "h-auto w-full object-cover"
                        }
                        // Small originals (e.g. a portrait photo) are not blown up past twice their size.
                        style={
                          block.image.centered
                            ? { maxWidth: Math.min(420, block.image.width * 2) }
                            : undefined
                        }
                      />
                    </Reveal>
                  );

                case "images":
                  return (
                    <Reveal
                      key={index}
                      className="flex flex-wrap items-center justify-center gap-4 py-4"
                    >
                      {block.images.map((image) => (
                        <Image
                          key={image.src}
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className={
                            image.width > image.height * 2.5
                              ? "h-auto w-full max-w-[900px]"
                              : "h-[260px] w-auto max-w-full object-contain sm:h-[360px]"
                          }
                        />
                      ))}
                    </Reveal>
                  );

                case "author":
                  return (
                    <Reveal key={index} className="py-4">
                      <div className="flex max-w-[900px] items-center gap-6">
                        <Image
                          src={block.image.src}
                          alt={block.image.alt}
                          width={block.image.width}
                          height={block.image.height}
                          sizes="160px"
                          className="h-auto w-[120px] shrink-0 sm:w-[160px]"
                        />
                        <div className="flex flex-col gap-2">
                          {block.lines.map((line, i) => (
                            <p key={i} className="type-body">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  );

                case "source":
                  return (
                    <p key={index} className="type-body max-w-[900px]">
                      Mənbə:{" "}
                      <a
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline-offset-4 hover:underline"
                      >
                        {block.label}
                      </a>
                    </p>
                  );
              }
            })}
          </div>
        </article>

        <ContactSection />
      </div>
    </div>
  );
}
