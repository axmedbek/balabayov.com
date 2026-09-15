import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1300px] px-5 md:px-[30px] xl:px-10">
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <h1 className="type-h2 text-ink">Səhifə tapılmadı</h1>
        <p className="type-body max-w-[500px]">
          Axtardığınız səhifə mövcud deyil və ya köçürülüb.
        </p>
        <Link
          href="/"
          className="type-nav border border-ink bg-ink px-7 py-3 text-canvas transition-colors hover:bg-transparent hover:text-ink"
        >
          Ana səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
}
