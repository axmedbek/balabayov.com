import { site } from "@/content/site";

/**
 * Bordered "Əlaqə" band with the email and phone buttons, shared by every page.
 */
export function ContactSection({ heading = "Əlaqə" }: { heading?: string }) {
  return (
    <section className="flex h-[300px] w-full flex-col items-center justify-center gap-5 border border-ink md:h-[400px] md:gap-8 xl:h-[245px]">
      <h2 className="type-h3 text-center text-ink">{heading}</h2>

      <div className="flex w-full flex-col items-center gap-3 px-5 sm:w-auto sm:flex-row sm:gap-6 sm:px-0">
        <ContactButton
          href={`mailto:${site.email}`}
          label="E-poçt"
          variant="solid"
        />
        <ContactButton
          href={`tel:${site.phone}`}
          label="Zəng"
          variant="outline"
        />
      </div>
    </section>
  );
}

function ContactButton({
  href,
  label,
  variant,
}: {
  href: string;
  label: string;
  variant: "solid" | "outline";
}) {
  const base =
    "flex w-full items-center justify-center gap-4 border border-ink px-7 py-3 type-nav transition-colors duration-200 sm:w-auto";
  const styles =
    variant === "solid"
      ? "bg-ink text-canvas hover:bg-transparent hover:text-ink"
      : "bg-transparent text-ink hover:bg-ink hover:text-canvas";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {label}
      <ArrowIcon />
    </a>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}
