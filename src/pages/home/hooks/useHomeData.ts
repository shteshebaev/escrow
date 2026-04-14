import { useQuery } from "@tanstack/react-query";
import { MOCK_SERVICES, MOCK_DEVELOPERS, MOCK_PARTNERS, MOCK_STATS } from "@/shared/constants/mocks";
import type { ServiceItem } from "@/entities/service/model";
import type { DeveloperOffer } from "@/entities/developer/model";
import type { Partner } from "@/entities/partner/model";

export interface HomePayload {
  readonly services: ServiceItem[];
  readonly offers: DeveloperOffer[];
  readonly partners: Partner[];
  readonly stats: readonly { label: string; value: string }[];
}

/**
 * Placeholder for real API integration. Swap the queryFn body with an
 * actual fetch call when backend is ready — signature stays the same.
 */
async function fetchHome(): Promise<HomePayload> {
  await new Promise((r) => setTimeout(r, 200));
  return {
    services: MOCK_SERVICES,
    offers: MOCK_DEVELOPERS,
    partners: MOCK_PARTNERS,
    stats: MOCK_STATS,
  };
}

export function useHomeData() {
  return useQuery({ queryKey: ["home"], queryFn: fetchHome });
}
