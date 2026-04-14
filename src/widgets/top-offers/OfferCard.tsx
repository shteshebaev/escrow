import { Card } from "@/shared/ui/card";
import type { DeveloperOffer } from "@/entities/developer/model";
import { MapPin } from "lucide-react";

export function OfferCard({ offer }: { offer: DeveloperOffer }): JSX.Element {
  return (
    <Card padded={false} interactive className="overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-gradient-to-br from-[#CBD5E1] to-[#94A3B8] grid place-items-center text-white/90 text-sm font-medium">
        {offer.title}
      </div>

      <div className="p-5 flex flex-col gap-2">
        <div className="text-[15px] font-bold text-ink-900">{offer.title}</div>
        <div className="text-[13px] font-light text-ink-500">
          {offer.description}
        </div>
        <div className="flex items-center gap-1.5 text-[12px] text-ink-500 pt-1">
          <MapPin size={14} />
          {offer.location}
        </div>
      </div>
    </Card>
  );
}
