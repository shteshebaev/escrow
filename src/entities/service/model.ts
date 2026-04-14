import type { ChipTone } from "@/shared/ui/chip";

export type ServiceCategory = "realty" | "legal" | "finance" | "info";

export interface ServiceItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: ServiceCategory;
  readonly accent: ChipTone;
  readonly href: string;
}
