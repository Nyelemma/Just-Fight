import { ShieldAlert } from "lucide-react";

import { equipmentRules } from "@/data/classes";

export function EquipmentNotice() {
  return (
    <aside className="rounded-sm border border-red-500/30 bg-red-950/20 p-5 md:p-6">
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-red-400" />
        <div>
          <h3 className="font-heading text-base font-semibold uppercase tracking-[0.14em] text-foreground">
            {equipmentRules.title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">{equipmentRules.intro}</p>
          <ul className="mt-3 space-y-2">
            {equipmentRules.items.map((item) => (
              <li key={item.discipline} className="text-sm leading-relaxed">
                <span className="font-semibold text-gold">{item.discipline}</span> — {item.detail}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">{equipmentRules.footer}</p>
        </div>
      </div>
    </aside>
  );
}
