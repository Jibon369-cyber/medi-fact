import { cache } from "react";
import { fetchServiceBySlug, fetchServices } from "./api";
import type { Service } from "./types";

/**
 * Server-side data getters. Wrapped in `React.cache` so the same API call
 * is shared between `generateMetadata` and the page within one request.
 */
export const getServices = cache(async (): Promise<Service[]> => fetchServices());

export const getServiceBySlug = cache(
  async (slug: string): Promise<Service | null> => fetchServiceBySlug(slug),
);
