/**
 * Sanity Studio, embedded at /studio.
 *
 * Marked `force-dynamic` and rendered through a client boundary: the Studio is
 * a browser application, and evaluating it in the RSC graph pulls in packages
 * that have no React Server Components build.
 */
export { metadata } from "./metadata";

export const dynamic = "force-dynamic";

export { default } from "./Studio";
