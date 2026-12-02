// Keep legacy storage values compatible with existing petition integrations.
export function competitionLabel(value: string): string {
  return ({ Gi: "Sport Jiu-Jitsu", Nogi: "Grappling", "No-Gi": "Grappling", "No Gi": "Grappling", Both: "Sport Jiu-Jitsu and Grappling" } as Record<string, string>)[value] ?? value;
}

// Reviewed presentation corrections only: do not rewrite stored history, URLs,
// quotations, or third-party organization names with a blanket replacement.
const eventCorrections: Record<string, { name?: string; notes?: string }> = {
  "905d04b1-a074-4d34-ae23-da670fe4b2c7": { name: "Houston Sport Jiu-Jitsu Open", notes: "AAU national qualifier competing under SJJIF Sport Jiu-Jitsu rules" },
  "a0fa20e7-d93e-42da-b15d-0425d428b0d6": { name: "SJJIF Sport Jiu-Jitsu & Grappling World Championship U13 & U17" },
  "68bfcc0d-6bab-4be5-9ef4-3b0c0d820248": { name: "AAU Sport Jiu-Jitsu National Championship", notes: "AAU / USA Grappling Sport Jiu-Jitsu nationals competing under SJJIF Sport Jiu-Jitsu rules." },
  "7ec204ca-0549-40f5-969b-94def544593f": { notes: "This is a USA Grappling sanctioned Sport Jiu-Jitsu and Grappling event." },
  "aa19f92f-c53c-47ba-9974-8670dd7aa6fb": { name: "USAG World Team Sport Jiu-Jitsu Qualifier — Senior World Cup / U13 / U17" },
  "2a7fcd25-ffe6-4941-8002-becc603a78f0": { name: "California Sport Jiu-Jitsu State Championship", notes: "AAU Nationals Qualifier — competing under SJJIF Sport Jiu-Jitsu rules" },
  "5c4a7bf1-0ee5-4e90-afba-8a003f4eb7ff": { name: "Texas Sport Jiu-Jitsu State Championship", notes: "AAU National Qualifier competing under SJJIF Sport Jiu-Jitsu rules" },
  "ff56167f-2d20-427b-810a-bb0ded89b8c2": { notes: "Senior National Teams Continental USA v Canada v Brazil competing under SJJIF Sport Jiu-Jitsu rules" },
};

export function presentEvent<T extends { id: string; name: string; notes: string | null }>(event: T): T {
  return { ...event, ...eventCorrections[event.id] };
}