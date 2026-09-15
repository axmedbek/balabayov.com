import type { Metadata } from "next";

/** The Studio is the editing surface, never content — keep it out of the index. */
export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};
