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
  priceINR: number;
  drawWatts: number;
  specs: string;
  profile: Profile;
}
export type Build = Partial<Record<Slot, Part>>;
type DemoPart = [family: string, specs: string, priceINR: number, drawWatts: number, profile: Profile];

function options(slot: Slot, rows: DemoPart[]): Part[] {
  return rows.map(([family, specs, priceINR, drawWatts, profile], i) => ({
    id: slot.toLowerCase().replaceAll(" ", "-") + "-" + (i + 1),
    slot, family, specs, priceINR, drawWatts, profile,
    name: family + " " + String(i + 1).padStart(2, "0"),
  }));
}
export const catalog = {
  Processor: options("Processor", [
    ["VERTEX", "6 cores · 4.5 GHz boost · Socket A", 14500, 65, { socket: "A" }],
    ["VERTEX", "8 cores · 5.1 GHz boost · Socket A", 21500, 105, { socket: "A", finish: "#30323b" }],
    ["COREX", "12 cores · 5.2 GHz boost · Socket B", 28500, 125, { socket: "B" }],
    ["COREX", "16 cores · 5.4 GHz boost · Socket B", 38900, 170, { socket: "B", finish: "#37373a" }],
  ]),
  Motherboard: options("Motherboard", [
    ["VERTEX AURON", "Socket A · DDR4 · 2× M.2", 10900, 35, { socket: "A", memory: "A", boardWidth: 2.48 }],
    ["VERTEX AURON", "Socket A · DDR5 · Wi-Fi 6E", 15500, 45, { socket: "A", memory: "B", boardWidth: 2.65 }],
    ["COREX", "Socket B · DDR5 · 4× M.2", 18600, 55, { socket: "B", memory: "B", boardWidth: 2.7 }],
    ["COREX", "Socket B · DDR4 · 2.5 Gb Ethernet", 12700, 38, { socket: "B", memory: "A", boardWidth: 2.42 }],
    ["COREX", "Socket A · DDR5 · 3× M.2", 16900, 48, { socket: "A", memory: "B", boardWidth: 2.52 }],
  ]),
  Memory: options("Memory", [
    ["PULSE", "16 GB (2×8 GB) · DDR4-3200", 3900, 6, { memory: "A", modules: 2 }],
    ["PULSE", "32 GB (2×16 GB) · DDR5-6000", 8200, 10, { memory: "B", modules: 2 }],
    ["PULSE", "64 GB (4×16 GB) · DDR4-3600", 11900, 16, { memory: "A", modules: 4 }],
    ["PULSE", "96 GB (4×24 GB) · DDR5-5600", 21900, 24, { memory: "B", modules: 4 }],
  ]),
  "Graphics Card": options("Graphics Card", [
    ["NOVA", "8 GB GDDR6 · 232 mm · Dual fan", 24900, 130, { length: 2.32, fans: 2 }],
    ["NOVA", "12 GB GDDR6 · 262 mm · Dual fan", 35500, 180, { length: 2.62, fans: 2 }],
    ["VERTEX", "16 GB GDDR6 · 312 mm · Triple fan", 54900, 260, { length: 3.12, fans: 3 }],
    ["VERTEX", "24 GB GDDR7 · 335 mm · Triple fan", 82900, 355, { length: 3.35, fans: 3 }],
  ]),
  Cooler: options("Cooler", [
    ["BREEZE", "65 mm low-profile · Socket A / B", 2400, 4, { height: .65 }],
    ["BREEZE", "84 mm compact tower · Socket A / B", 3900, 6, { height: .84 }],
    ["TIDE", "110 mm dual fan · Socket A / B", 5200, 9, { height: 1.1 }],
    ["TIDE", "125 mm dual tower · Socket A / B", 6900, 12, { height: 1.25 }],
  ]),
  "Power Supply": options("Power Supply", [
    ["VOLT", "450 W · Bronze tier · Fixed cables", 3900, 0, { length: 1.4, capacityWatts: 450 }],
    ["VOLT", "650 W · Gold tier · Semi-modular", 6400, 0, { length: 1.48, capacityWatts: 650 }],
    ["VOLT", "850 W · Gold tier · Fully modular", 8900, 0, { length: 1.56, capacityWatts: 850 }],
    ["VOLT", "1,000 W · Platinum tier · Fully modular", 12900, 0, { length: 1.64, capacityWatts: 1000 }],
  ]),
  Case: options("Case", [
    ["FRAME", "315 mm GPU · 120 mm cooler clearance", 4600, 6, { clearance: 3.15, coolerClearance: 1.2 }],
    ["FRAME", "360 mm GPU · 150 mm cooler clearance", 6800, 9, { clearance: 3.6, coolerClearance: 1.5 }],
    ["FRAME", "295 mm GPU · 98 mm cooler clearance", 4200, 4, { clearance: 2.95, coolerClearance: .98 }],
  ]),
  Storage: options("Storage", [
    ["FLASH", "1 TB NVMe · PCIe 4.0 · 5,000 MB/s", 5400, 5, { finish: "#25322f" }],
    ["FLASH", "2 TB NVMe · PCIe 4.0 · 7,000 MB/s", 9200, 8, { finish: "#493b5e" }],
  ]),
} satisfies Record<Slot, Part[]>;

type Conflict = { slots: Slot[]; message: string };
export function evaluate(build: Build) {
  const parts = slots.flatMap(slot => build[slot] ?? []);
  const watts = parts.reduce((sum, part) => sum + part.drawWatts, 0);
  const subtotal = parts.reduce((sum, part) => sum + part.priceINR, 0);
  const adjustment = Math.round(subtotal * .04 * 100) / 100;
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
  const headroom = capacity == null ? null : capacity - watts;
  if (headroom != null && headroom < 0) {
    conflicts.push({
      slots: ["Power Supply"],
      message: `Estimated load exceeds the selected ${capacity} W power supply by ${-headroom} W.`,
    });
  }
  return { watts, capacity, headroom, subtotal, adjustment, total: subtotal - adjustment,
    conflicts, count: parts.length, ready: parts.length === slots.length && !conflicts.length };
}
