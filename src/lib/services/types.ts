export const SERVICE_ICON_KEYS = [
  "heart-pulse",
  "heart",
  "activity",
  "brain",
  "message-square-heart",
  "bone",
  "baby",
  "flower-2",
  "stethoscope",
  "ribbon",
  "scan-line",
  "microscope",
  "pill",
  "syringe",
  "eye",
  "ear",
  "droplet",
  "dna",
  "shield-check",
  "users",
] as const;

export type ServiceIconKey = (typeof SERVICE_ICON_KEYS)[number];

export const SERVICE_THEME_KEYS = [
  "rose",
  "violet",
  "sky",
  "amber",
  "orange",
  "pink",
  "emerald",
  "teal",
  "blue",
  "slate",
] as const;

export type ServiceThemeKey = (typeof SERVICE_THEME_KEYS)[number];

/** Normalized service/department shape used across the public site. */
export type Service = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: ServiceIconKey;
  chips: string[];
  treats: string[];
  specialists: number;
  nextAvailable: string;
  location: string;
  keywords: string[];
  theme: ServiceThemeKey;
  order: number;
};

/** Lightweight option passed to the appointment form. */
export type ServiceOption = {
  id: string;
  slug: string;
  name: string;
};

/**
 * Shape the admin panel should POST to the backend `POST /services` endpoint
 * (stored in MongoDB). `icon`, `chips`, `treats`, `keywords`, `theme` and
 * `order` are optional — the backend/client will fill sensible defaults.
 */
export type ServiceWritePayload = {
  slug?: string;
  name: string;
  category: string;
  description?: string;
  icon?: ServiceIconKey | string;
  chips?: string[];
  treats?: string[];
  specialists?: number;
  nextAvailable?: string;
  location?: string;
  keywords?: string[];
  theme?: ServiceThemeKey | string;
  order?: number;
  published?: boolean;
};

/** Body sent to the backend `POST /appointments` endpoint. */
export type AppointmentRequest = {
  name: string;
  phone: string;
  departmentId: string | null;
  departmentName: string | null;
  preferredTime: string;
};
