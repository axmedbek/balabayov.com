import Image from "next/image";
import Link from "next/link";

import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <div className="flex flex-col items-center gap-[35px] py-8">
        <div className="flex w-full items-center justify-between">
          <Link href="/" aria-label={site.name}>
            <Image
              src="/images/logo-dark.png"
              alt={site.name}
              width={183}
              height={154}
              className="h-8 w-auto"
            />
          </Link>
        </div>

        <div className="h-px w-full bg-ink-faint" />

        <div className="flex w-full flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="type-body text-ink" style={{ fontSize: 18, lineHeight: 1.4 }}>
            © {year} - Bütün hüquqlar qorunur.
          </p>
          <p className="type-body text-ink" style={{ fontSize: 18, lineHeight: 1.4 }}>
            {site.credit.prefix}{" "}
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              {site.credit.name}
            </a>{" "}
            {site.credit.suffix}
          </p>
        </div>
      </div>
    </footer>
  );
}
