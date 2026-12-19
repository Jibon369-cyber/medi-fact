import type {
  AppointmentRequest,
  Service,
  ServiceIconKey,
  ServiceThemeKey,
} from "./types";

const DEFAULT_API_BASE_URL = "http://localhost:5000/api";
const REQUEST_TIMEOUT_MS = 12_000;

/**
 * Base URL of the backend API (Express/Nest/etc. backed by MongoDB).
 * Set `NEXT_PUBLIC_API_URL` in `.env.local`, e.g. `http://localhost:5000/api`.
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_BASE_URL
).replace(/\/+$/, "");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pick(source: Record<string, unknown>, keys: string[]): unknown {
  for (const key of keys) {
    const value = source[key];
    if (value !== undefined && value !== null) return value;
  }
  return undefined;
}

function toText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}

function toTextList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .flatMap((item) => {
        if (typeof item === "string") return [item.trim()];
        if (typeof item === "number") return [String(item)];
        if (isRecord(item)) {
          const text = toText(pick(item, ["name", "title", "label", "value"]));
          return text ? [text] : [];
        }
        return [];
      })
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const ICON_ALIASES: Record<string, ServiceIconKey> = {
  heartpulse: "heart-pulse",
  heart: "heart-pulse",
  cardiology: "heart-pulse",
  cardiac: "heart-pulse",
  brain: "brain",
  neurology: "brain",
  messagesquareheart: "message-square-heart",
  mentalhealth: "message-square-heart",
  behavioralhealth: "message-square-heart",
  bone: "bone",
  orthopedics: "bone",
  baby: "baby",
  pediatrics: "baby",
  flower2: "flower-2",
  flower: "flower-2",
  womenshealth: "flower-2",
  stethoscope: "stethoscope",
  primarycare: "stethoscope",
  ribbon: "ribbon",
  oncology: "ribbon",
  scanline: "scan-line",
  diagnostics: "scan-line",
  imaging: "scan-line",
  activity: "activity",
  microscope: "microscope",
  pill: "pill",
  syringe: "syringe",
  eye: "eye",
  ear: "ear",
  droplet: "droplet",
  dna: "dna",
  shieldcheck: "shield-check",
  users: "users",
};

function resolveIconKey(value: unknown): ServiceIconKey {
  const key = toText(value).toLowerCase().replace(/[^a-z0-9]/g, "");
  return ICON_ALIASES[key] ?? "stethoscope";
}

const THEME_ALIASES: Record<string, ServiceThemeKey> = {
  rose: "rose",
  red: "rose",
  violet: "violet",
  purple: "violet",
  sky: "sky",
  cyan: "sky",
  amber: "amber",
  yellow: "amber",
  orange: "orange",
  pink: "pink",
  emerald: "emerald",
  green: "emerald",
  teal: "teal",
  blue: "blue",
  slate: "slate",
  gray: "slate",
  grey: "slate",
};

const FALLBACK_THEME_POOL: ServiceThemeKey[] = [
  "teal",
  "blue",
  "sky",
  "violet",
  "rose",
  "amber",
  "emerald",
  "pink",
  "orange",
];

function resolveThemeKey(rawTheme: unknown, seed: string): ServiceThemeKey {
  const key = toText(rawTheme).toLowerCase().replace(/[^a-z]/g, "");
  if (THEME_ALIASES[key]) return THEME_ALIASES[key];

  let hash = 0;
  for (const char of seed) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return FALLBACK_THEME_POOL[hash % FALLBACK_THEME_POOL.length];
}

/**
 * Converts a raw Mongo/API record into the canonical `Service` shape.
 * Returns `null` for unpublished/invalid records.
 */
export function normalizeService(raw: unknown, index: number): Service | null {
  if (!isRecord(raw)) return null;

  if (
    raw.published === false ||
    raw.isPublished === false ||
    raw.active === false ||
    raw.visible === false
  ) {
    return null;
  }

  const status = toText(raw.status).toLowerCase();
  if (status === "draft" || status === "inactive" || status === "unpublished") {
    return null;
  }

  const name = toText(pick(raw, ["name", "title", "serviceName", "departmentName"]));
  if (!name) return null;

  const category =
    toText(pick(raw, ["category", "specialty", "group", "departmentCategory"])) ||
    "General care";

  const rawId = pick(raw, ["_id", "id", "serviceId"]);
  const id = isRecord(rawId) ? toText(rawId.$oid) : toText(rawId);

  const rawSlug = toText(pick(raw, ["slug", "handle"]));
  const slug = slugify(rawSlug || name) || `service-${index + 1}`;

  const description =
    toText(
      pick(raw, ["description", "summary", "overview", "shortDescription"]),
    ) ||
    "Our care team is here to help you understand your options and get the right treatment.";

  const specialistsSource = pick(raw, [
    "specialists",
    "specialistCount",
    "doctors",
    "careTeam",
  ]);
  let specialists = 0;
  if (Array.isArray(specialistsSource)) {
    specialists = specialistsSource.length;
  } else if (typeof specialistsSource === "number" && Number.isFinite(specialistsSource)) {
    specialists = Math.max(0, Math.round(specialistsSource));
  } else if (typeof specialistsSource === "string") {
    const parsed = Number(specialistsSource.replace(/[^\d.]/g, ""));
    specialists = Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : 0;
  }

  const rawOrder = pick(raw, ["order", "sortOrder", "displayOrder"]);
  const parsedOrder =
    typeof rawOrder === "number" ? rawOrder : Number(rawOrder);

  return {
    id: id || slug,
    slug,
    name,
    category,
    description,
    icon: resolveIconKey(pick(raw, ["icon", "iconName"])),
    chips: toTextList(pick(raw, ["chips", "highlights"])),
    treats: toTextList(pick(raw, ["treats", "treatments", "conditions", "procedures"])),
    specialists,
    nextAvailable:
      toText(pick(raw, ["nextAvailable", "availability", "waitingTime"])) ||
      "Contact us for availability",
    location:
      toText(pick(raw, ["location", "floor", "where", "departmentLocation"])) ||
      "Main campus",
    keywords: toTextList(pick(raw, ["keywords", "searchTerms", "searchKeywords"])),
    theme: resolveThemeKey(
      pick(raw, ["theme", "color", "colorTheme"]),
      category || name,
    ),
    order: Number.isFinite(parsedOrder) ? parsedOrder : index + 1,
  };
}

function extractRawList(payload: unknown, depth = 0): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload) || depth > 2) return [];

  for (const key of ["services", "departments", "data", "results", "docs", "items", "records"]) {
    const value = payload[key];
    if (Array.isArray(value)) return value;
    if (isRecord(value)) {
      const nested = extractRawList(value, depth + 1);
      if (nested.length > 0) return nested;
    }
  }

  return [];
}

function extractRawItem(payload: unknown, depth = 0): unknown {
  if (!isRecord(payload) || depth > 2) return payload;

  for (const key of ["service", "department", "data", "item", "result"]) {
    const value = payload[key];
    if (isRecord(value)) return extractRawItem(value, depth + 1);
    if (Array.isArray(value) && value.length === 1) return value[0];
  }

  return payload;
}

function toServiceList(payload: unknown): Service[] {
  return extractRawList(payload)
    .map((item, index) => normalizeService(item, index))
    .filter((service): service is Service => service !== null)
    .sort((a, b) => a.order - b.order);
}

async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
  return fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
    signal: init.signal ?? AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

/** GET `/services` — all published services/departments. */
export async function fetchServices(): Promise<Service[]> {
  let response: Response;
  try {
    response = await apiFetch("/services", { cache: "no-store" });
  } catch {
    throw new Error("Unable to reach the services API.");
  }

  if (!response.ok) {
    throw new Error(`Services API responded with status ${response.status}.`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Services API returned invalid JSON.");
  }

  return toServiceList(payload);
}

/**
 * GET `/services/:slug` — single service. Falls back to filtering the list
 * response if the backend only exposes the collection endpoint.
 */
export async function fetchServiceBySlug(slug: string): Promise<Service | null> {
  try {
    const response = await apiFetch(`/services/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });

    if (response.ok) {
      const payload: unknown = await response.json();
      const service = normalizeService(extractRawItem(payload), 0);
      if (service && (service.slug === slug || service.id === slug)) {
        return service;
      }
    }
  } catch {
    // Fall through to the collection endpoint below.
  }

  const services = await fetchServices();
  return services.find((service) => service.slug === slug || service.id === slug) ?? null;
}

/** POST `/appointments` — sends an appointment request to the backend. */
export async function submitAppointment(payload: AppointmentRequest): Promise<void> {
  let response: Response;
  try {
    response = await apiFetch("/appointments", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Unable to reach the appointment service. Please call us instead.");
  }

  if (response.ok) return;

  let message = `We couldn't send your request (status ${response.status}). Please call us instead.`;
  try {
    const body: unknown = await response.json();
    if (isRecord(body)) {
      const apiMessage = toText(pick(body, ["message", "error", "detail"]));
      if (apiMessage) message = apiMessage;
    }
  } catch {
    // Keep the default message when the error body is not JSON.
  }
  throw new Error(message);
}
