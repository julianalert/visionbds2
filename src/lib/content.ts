import { cacheLife, cacheTag } from "next/cache";
import { home, site } from "@/content/home";
import type { HomeContent, SiteContent } from "@/content/types";

/*
 * Data access for page content.
 *
 * Today these return the static objects from `src/content/home.ts`.
 * To make the site dynamic, replace the body with a CMS / database call that
 * returns the same shape. Pages and components don't need to change.
 *
 * `use cache` keeps the page prerendered; call `revalidateTag("content")`
 * from a webhook or server action to refresh it after an edit.
 */

export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("hours");
  cacheTag("content");
  return site;
}

export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheLife("hours");
  cacheTag("content");
  return home;
}
