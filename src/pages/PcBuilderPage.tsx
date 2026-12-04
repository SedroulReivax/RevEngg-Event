import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Cpu, ShoppingBag, Zap } from "lucide-react";
import { PC_BUILDER_PARTS, PRODUCTS, type PcPart } from "../data/nexoraData";
import { useStore } from "../context/StoreContext";

const SLOTS: PcPart["slot"][] = [
  "CPU",
  "GPU",
  "Motherboard",
  "Memory",
  "Storage",
  "Power",
];

export function PcBuilderPage() {
  const { addToCart, showToast } = useStore();
  const [selectedBySlot, setSelectedBySlot] = useState<Record<PcPart["slot"], string>>({
    CPU: "cpu-1",
    GPU: "gpu-1",
    Motherboard: "mb-1",
    Memory: "ram-1",
    Storage: "ssd-1",
    Power: "psu-1",
  });

  const selectedParts = useMemo(
    () =>
      SLOTS.map((slot) =>
        PC_BUILDER_PARTS.find((p) => p.id === selectedBySlot[slot])!,
      ),
    [selectedBySlot],
  );

  const totalPrice = useMemo(
    () => selectedParts.reduce((sum, p) => sum + p.price, 0),
    [selectedParts],
  );

  const drawWatts = useMemo(
    () =>
      selectedParts
        .filter((p) => p.slot !== "Power")
        .reduce((sum, p) => sum + p.wattage, 0),
    [selectedParts],
  );

  const psuCapacity =
    selectedParts.find((p) => p.slot === "Power")?.wattage ?? 1200;
  const cpuPart = selectedParts.find((p) => p.slot === "CPU");
  const mbPart = selectedParts.find((p) => p.slot === "Motherboard");
  const socketOk = cpuPart?.socket === mbPart?.socket;
  const headroomOk = psuCapacity >= drawWatts + 200;
  const allChecksOk = socketOk && headroomOk;

  const handleAddRigToCart = () => {
    addToCart({
      ...PRODUCTS[0],
      id: `custom-rig-${Date.now()}`,
      name: `Custom nexora Rig (${selectedParts[1].name.split(" ")[0]})`,
      price: totalPrice,
      specs: selectedParts.slice(0, 3).map((p) => p.name),
    });
    showToast("Custom PC build added to bag");
  };

  return (
    <main className="min-h-screen bg-[#07070A] pt-24 pb-20 text-white">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-white/10 pb-6">
          <p className="eyebrow-code-dark">MODULAR CONFIGURATOR</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            nexora <span className="serif-accent-light font-normal">PC Builder</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-400">
            Select verified components below. Real-time power budget and ATX 3.1 thermal clearance are checked automatically.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Component Slots */}
          <div className="space-y-4 lg:col-span-2">
            {SLOTS.map((slot) => {
              const options = PC_BUILDER_PARTS.filter((p) => p.slot === slot);
              const activeId = selectedBySlot[slot];

              return (
                <section
                  key={slot}
                  className="rounded-[18px] border border-[#C4B5FD]/25 bg-[#100F17] p-5"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
                      {slot}
                    </h2>
                    <Cpu size={15} aria-hidden="true" className="text-zinc-500" />
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {options.map((part) => {
                      const active = part.id === activeId;
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() =>
                            setSelectedBySlot((prev) => ({ ...prev, [slot]: part.id }))
                          }
                          className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD] ${
                            active
                              ? "border-[#DDD6FE] bg-[#5B21B6]/25"
                              : "border-white/10 bg-[#09090D] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-white">
                              {part.name}
                            </span>
                            <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">
                              ${part.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-zinc-400">
                            {part.brand} · {part.spec}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Sticky Summary Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[18px] border border-[#C4B5FD]/35 bg-[#100F17] p-6">
              <p className="eyebrow-code-dark">BUILD SUMMARY</p>
              <div className="mt-4 space-y-2.5 border-b border-white/10 pb-4">
                {selectedParts.map((part) => (
                  <div key={part.id} className="flex items-center justify-between gap-3 text-xs">
                    <span className="truncate text-zinc-300">
                      <span className="font-mono text-zinc-500">{part.slot}:</span> {part.name}
                    </span>
                    <span className="shrink-0 font-mono text-zinc-200 tabular-nums">
                      ${part.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-center justify-between text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Zap size={13} aria-hidden="true" className="text-[#C4B5FD]" />
                    Estimated Peak Draw
                  </span>
                  <span className="font-mono text-white tabular-nums">
                    {drawWatts}W / {psuCapacity}W PSU
                  </span>
                </div>

                <div
                  className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${
                    allChecksOk
                      ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-400/35 bg-amber-500/12 text-amber-200"
                  }`}
                >
                  {allChecksOk ? (
                    <CheckCircle2 size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertTriangle size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
                  )}
                  <span>
                    {!socketOk
                      ? `Socket mismatch: ${cpuPart?.socket} CPU requires an ${cpuPart?.socket} motherboard`
                      : !headroomOk
                        ? "Upgrade to 1600W PSU for 200W+ transient headroom"
                        : "Compatibility & power headroom verified"}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-sm text-zinc-400">Total Build</span>
                <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddRigToCart}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#C4B5FD]"
              >
                <ShoppingBag size={16} aria-hidden="true" />
                Add Full Build to Bag
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
