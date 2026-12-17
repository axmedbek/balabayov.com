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
    src: "/images/home-work-1.jpg",
    alt: "Sədəflə bəzədilmiş tar — Nizaminin Xəmsəsi",
    width: 1500,
    height: 1200,
    className: "xl:col-span-3 xl:row-span-2",
    reveal: "right" as const,
  },
  {
    src: "/images/home-work-2.png",
    alt: "Sədəf işləməsinin detalı",
    width: 1212,
    height: 1817,
    className: "xl:col-span-2 xl:row-span-3",
    reveal: "left" as const,
  },
  {
    src: "/images/home-work-3.png",
    alt: "Sədəflə bəzədilmiş musiqi aləti",
    width: 2828,
    height: 4032,
    className: "xl:col-span-2 xl:row-span-3",
    reveal: "up" as const,
  },
  {
    src: "/images/home-work-4.png",
    alt: "Usta Balabəyin əl işi",
    width: 1817,
    height: 1212,
    className: "xl:col-span-3 xl:row-span-2",
    reveal: "right" as const,
  },
];

export default function HomePage() {
  // The featured photos are of the Khamsa tar, so the tiles open that work.
  const firstWork = getWork("khamsa-of-nizami");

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
                  href={firstWork ? `/works/${firstWork.slug}` : "/works"}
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
