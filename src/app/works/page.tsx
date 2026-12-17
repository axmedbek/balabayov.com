import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
import { works } from "@/content/works";

export const metadata: Metadata = {
  title: "İşlər",
  description:
    "Usta Balabəy Balabəyovun seçilmiş əsərləri — sədəf və qiymətli daşlarla bəzədilmiş tar, saz və kamança.",
  alternates: { canonical: "/works" },
  openGraph: {
    url: `${site.url}/works`,
    title: `İşlər | ${site.name}`,
    description: "Usta Balabəy Balabəyovun seçilmiş əsərləri.",
    images: ["/images/og-image.png"],
  },
};

export default function WorksPage() {
  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <div className="flex flex-col gap-[100px] pt-[60px] pb-[150px] xl:gap-[150px] xl:pt-[100px]">
        <section className="flex flex-col gap-[50px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <h1 className="type-h2 text-ink">Seçilmiş əsərlər</h1>
              <p className="type-body">Usta Balabəyin seçilmiş əsərləri</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-[50px] md:grid-cols-2">
            {works.map((work, index) => (
              <Reveal key={work.slug} delay={index * 0.1}>
                <article className="flex flex-col gap-5">
                  <Link
                    href={`/works/${work.slug}`}
                    className="group relative block aspect-[3/2] overflow-hidden"
                  >
                    {work.cover ? (
                      <Image
                        src={work.cover.src}
                        alt={work.cover.alt}
                        width={work.cover.width}
                        height={work.cover.height}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={
                          work.cover.rotate
                            ? // Portrait photo turned landscape: sized to the box's swapped sides, then rotated.
                              "absolute top-1/2 left-1/2 h-[150%] w-[66.667%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            : work.cover.contain
                              ? "h-full w-full bg-[#2b2d2e] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                              : "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        }
                      />
                    ) : (
                      // No photo yet: a quiet text card in the same 3:2 frame.
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-ink/30 p-8 text-center transition-colors duration-500 group-hover:border-ink/60">
                        <span className="type-h3 text-ink">{work.title}</span>
                        {work.year ? <span className="type-body">{work.year}</span> : null}
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-col gap-3">
                    <h2 className="type-h3 text-ink">
                      <Link
                        href={`/works/${work.slug}`}
                        className="transition-colors hover:text-white"
                      >
                        {work.title}
                      </Link>
                    </h2>
                    <p className="type-body">{work.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <ContactSection heading="Contact" />
      </div>
    </div>
  );
}
