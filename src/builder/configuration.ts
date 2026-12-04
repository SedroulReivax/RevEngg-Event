export const slots = ["Processor", "Motherboard", "Memory", "Graphics Card", "Cooler", "Power Supply", "Case", "Storage"] as const;
export type Slot = typeof slots[number];
export const inspectionOrder: Slot[] = ["Case", "Motherboard", "Processor", "Cooler", "Memory", "Storage", "Graphics Card", "Power Supply"];

// Prototype fit and mesh profiles. Commercial specifications can be supplied independently.
export interface Profile {
  socket?: string;
  memory?: string;
  modules?: number;
  fans?: number;
  length?: number;
  clearance?: number;
  height?: number;
  coolerClearance?: number;
  boardWidth?: number;
  capacityWatts?: number;
  finish?: string;
}
export interface Part {
  id: string;
  slot: Slot;
  family: string;
  name: string;
  image?: string;
  priceINR?: number;
  drawWatts?: number;
  profile: Profile;
}
export type Build = Partial<Record<Slot, Part>>;
function options(slot: Slot, rows: [string, Profile][]): Part[] {
  return rows.map(([family, profile], i) => ({
    id: slot.toLowerCase().replaceAll(" ", "-") + "-" + (i + 1),
    slot, family, profile, name: family + " " + String(i + 1).padStart(2, "0"),
  }));
}
export const catalog = {
  Processor: options("Processor", [
    ["VERTEX", { socket: "A" }], ["VERTEX", { socket: "A", finish: "#30323b" }],
    ["COREX", { socket: "B" }], ["COREX", { socket: "B", finish: "#37373a" }],
  ]),
  Motherboard: options("Motherboard", [
    ["VERTEX AURON", { socket: "A", memory: "A", boardWidth: 2.48 }],
    ["VERTEX AURON", { socket: "A", memory: "B", boardWidth: 2.65 }],
    ["COREX", { socket: "B", memory: "B", boardWidth: 2.7 }],
    ["COREX", { socket: "B", memory: "A", boardWidth: 2.42 }],
    ["COREX", { socket: "A", memory: "B", boardWidth: 2.52 }],
  ]),
  Memory: options("Memory", [
    ["PULSE", { memory: "A", modules: 2 }], ["PULSE", { memory: "B", modules: 2 }],
    ["PULSE", { memory: "A", modules: 4 }], ["PULSE", { memory: "B", modules: 4 }],
  ]),
  "Graphics Card": options("Graphics Card", [
    ["NOVA", { length: 2.32, fans: 2 }], ["NOVA", { length: 2.62, fans: 2 }],
    ["VERTEX", { length: 3.12, fans: 3 }], ["VERTEX", { length: 3.35, fans: 3 }],
  ]),
  Cooler: options("Cooler", [
    ["BREEZE", { height: .65 }], ["BREEZE", { height: .84 }],
    ["TIDE", { height: 1.1 }], ["TIDE", { height: 1.25 }],
  ]),
  "Power Supply": options("Power Supply", [
    ["VOLT", { length: 1.4 }], ["VOLT", { length: 1.48 }],
    ["VOLT", { length: 1.56 }], ["VOLT", { length: 1.64 }],
  ]),
  Case: options("Case", [
    ["FRAME", { clearance: 3.15, coolerClearance: 1.2 }],
    ["FRAME", { clearance: 3.6, coolerClearance: 1.5 }],
    ["FRAME", { clearance: 2.95, coolerClearance: .98 }],
  ]),
  Storage: options("Storage", [
    ["FLASH", { finish: "#25322f" }], ["FLASH", { finish: "#493b5e" }],
  ]),
} satisfies Record<Slot, Part[]>;

type Conflict = { slots: Slot[]; message: string };
export function evaluate(build: Build) {
  const parts = slots.flatMap(slot => build[slot] ?? []);
  const sumKnown = (items: Part[], key: "priceINR" | "drawWatts") =>
    items.every(part => part[key] != null) ? items.reduce((sum, part) => sum + part[key]!, 0) : null;
  const watts = sumKnown(parts.filter(part => part.slot !== "Power Supply"), "drawWatts");
  const subtotal = sumKnown(parts, "priceINR");
  const adjustment = subtotal == null ? null : Math.round(subtotal * .04 * 100) / 100;
  const conflicts: Conflict[] = [];
  const rule = (a: Slot, b: Slot, fails: (left: Profile, right: Profile) => boolean, message: string) => {
    if (build[a] && build[b] && fails(build[a].profile, build[b].profile)) conflicts.push({ slots: [a, b], message });
  };
  rule("Processor", "Motherboard", (a,b) => !!a.socket && !!b.socket && a.socket !== b.socket, "The processor and motherboard use different sockets.");
  rule("Memory", "Motherboard", (a,b) => !!a.memory && !!b.memory && a.memory !== b.memory, "The memory kit does not fit this motherboard’s DIMM slots.");
  rule("Graphics Card", "Case", (a,b) => a.length != null && b.clearance != null && a.length > b.clearance, "The graphics card exceeds the case’s card clearance.");
  rule("Cooler", "Case", (a,b) => a.height != null && b.coolerClearance != null && a.height > b.coolerClearance, "The cooler is too tall for this case.");
  rule("Cooler", "Processor", (a,b) => !!a.socket && !!b.socket && a.socket !== b.socket, "The cooler mount does not fit the processor socket.");
  const capacity = build["Power Supply"]?.profile.capacityWatts;
  const knownDraw = parts.reduce((n,p) => n + (p.slot === "Power Supply" ? 0 : p.drawWatts ?? 0), 0);
  if (capacity != null && knownDraw > capacity) conflicts.push({ slots: ["Power Supply"], message: "The selected parts exceed the power supply’s capacity." });
  return { watts, subtotal, adjustment, total: subtotal == null || adjustment == null ? null : subtotal - adjustment,
    conflicts, count: parts.length, ready: parts.length === slots.length && !conflicts.length };
}
