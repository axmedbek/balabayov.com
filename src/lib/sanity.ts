import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2024-10-01";

/** True once Sanity credentials are configured in the environment. */
export const sanityEnabled = projectId.length > 0;

export const sanityClient = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  // Served from the CDN and revalidated by the page's own revalidate setting.
  useCdn: true,
});

const builder = imageUrlBuilder({ projectId: projectId || "placeholder", dataset });

/** Build a sized, optimized URL for a Sanity image reference. */
export const urlForImage = (source: SanityImageSource) => builder.image(source);
