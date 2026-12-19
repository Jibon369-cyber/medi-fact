import {
  Activity,
  Baby,
  Bone,
  Brain,
  Droplet,
  Dna,
  Ear,
  Eye,
  Flower2,
  Heart,
  HeartPulse,
  MessageSquareHeart,
  Microscope,
  Pill,
  Ribbon,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/services/types";

const SERVICE_ICONS: Record<ServiceIconKey, LucideIcon> = {
  "heart-pulse": HeartPulse,
  heart: Heart,
  activity: Activity,
  brain: Brain,
  "message-square-heart": MessageSquareHeart,
  bone: Bone,
  baby: Baby,
  "flower-2": Flower2,
  stethoscope: Stethoscope,
  ribbon: Ribbon,
  "scan-line": ScanLine,
  microscope: Microscope,
  pill: Pill,
  syringe: Syringe,
  eye: Eye,
  ear: Ear,
  droplet: Droplet,
  dna: Dna,
  "shield-check": ShieldCheck,
  users: Users,
};

type ServiceIconProps = {
  name: ServiceIconKey | string | undefined;
  className?: string;
  strokeWidth?: number;
};

export function ServiceIcon({ name, className, strokeWidth = 1.8 }: ServiceIconProps) {
  const Icon =
    name && name in SERVICE_ICONS
      ? SERVICE_ICONS[name as ServiceIconKey]
      : Stethoscope;

  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
