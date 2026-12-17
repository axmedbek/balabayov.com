import Image from "next/image";
import Link from "next/link";

import { ContactSection } from "@/components/ContactSection";
import { HomeHero } from "@/components/HomeHero";
import { ProseBlocks } from "@/components/ProseBlocks";
import { Reveal } from "@/components/Reveal";
import { aboutIntro } from "@/content/pages";
import { getWork } from "@/content/works";

/**
 * The featured grid on the home page. Each tile spans a different number of
 * columns and rows, reproducing the original asymmetric layout. Tiles link to
 * the work detail page when one exists, otherwise to the works index.
 */
const FEATURED = [
  {
    slug: "fuzuli-kamancha",
    src: "/images/work-kamancha-13.webp",
    alt: 'Füzulinin "Leyli və Məcnun" mövzusunda sədəfli kamança',
    width: 1200,
    height: 800,
    className: "xl:col-span-2 xl:row-span-2",
    reveal: "right" as const,
  },
  {
    slug: "nard",
    src: "/images/home-work-nard-2.webp",
    alt: "Sədəfli nərdin oyun xanaları və brilyantla bəzədilmiş nərd daşı",
    width: 1600,
    height: 1200,
    className: "xl:col-span-3 xl:row-span-2",
    reveal: "left" as const,
  },
  {
    slug: "khamsa-of-nizami",
    src: "/images/work-khamsa-cover.jpeg",
    alt: "Sədəflə bəzədilmiş tar — Nizaminin Xəmsəsi",
    width: 1040,
    height: 694,
    className: "xl:col-span-2 xl:row-span-2",
    reveal: "right" as const,
  },
  {
    slug: "qaval",
    src: "/images/work-qaval-trio.webp",
    alt: "Sədəfli qaval, tar və kamança bir yerdə",
    width: 1600,
    height: 1066,
    className: "xl:col-span-3 xl:row-span-2",
    reveal: "up" as const,
  },
  {
    slug: "louvre-tar",
    src: "/images/work-louvre-1.webp",
    alt: "Luvr muzeyində saxlanılan sədəfli tar (1993)",
    width: 1600,
    height: 1240,
    className: "sm:col-span-2 xl:col-span-5 xl:row-span-3",
    reveal: "left" as const,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <HomeHero />

      <div className="flex flex-col gap-[150px] pb-[150px] xl:gap-[200px] xl:pb-[100px]">
        {/* Selected works */}
        <section id="portfolio" className="flex flex-col gap-5 xl:gap-[50px]">
          <Reveal>
            <h2 className="type-h2 text-ink">Seçilmiş əsərlər</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5 xl:auto-rows-[200px] xl:gap-[25px]">
            {FEATURED.map((tile) => (
              <Reveal
                key={tile.src}
                direction={tile.reveal}
                className={tile.className}
              >
                <Link
                  href={getWork(tile.slug) ? `/works/${tile.slug}` : "/works"}
                  className="group block h-full w-full overflow-hidden"
                >
                  <Image
                    src={tile.src}
                    alt={tile.alt}
                    width={tile.width}
                    height={tile.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 60vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="flex flex-col gap-[50px] xl:flex-row xl:gap-[125px]">
          <div className="flex flex-1 flex-col gap-5 xl:gap-4">
            <Reveal>
              <h2 className="type-h2 text-ink">Haqqında</h2>
            </Reveal>

            <ProseBlocks blocks={aboutIntro} />

            <Reveal>
              <Link
                href="/biography"
                className="type-nav mt-2 inline-flex w-fit items-center gap-2 text-ink underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Ətraflı oxu
                <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="relative w-full xl:h-[648px] xl:flex-1">
            <Reveal direction="left" className="h-full w-full">
              <div className="relative h-[400px] w-full border border-ink xl:h-full">
                <Image
                  src="/images/about-portrait-alt.png"
                  alt="Usta Balabəy Balabəyov emalatxanasında"
                  fill
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <ContactSection />
      </div>
    </div>
  );
}
