import { lazy, Suspense, useState } from "react";
import { AlertTriangle, Check, CircuitBoard, Cpu, Fan, Gpu, HardDrive, MemoryStick, PcCase, PlugZap, ShoppingBag, Zap } from "lucide-react";
import { catalog, evaluate, slots, type Build, type Slot } from "../builder/configuration";
import { formatINR } from "../data/nexoraData";
import { useStore } from "../context/StoreContext";
import "../builder/builder.css";

const AssemblyViewport=lazy(()=>import("../builder/AssemblyViewport"));
const icons={Processor:Cpu, Motherboard:CircuitBoard, Memory:MemoryStick, "Graphics Card":Gpu, Cooler:Fan, "Power Supply":PlugZap, Case:PcCase, Storage:HardDrive};
const renders=import.meta.glob<string>("../builder/renders/*.webp", { eager:true, import:"default" });

export function PcBuilderPage() {
  const [build,setBuild]=useState<Build>({});
  const [active,setActive]=useState<Slot>("Processor");
  const [resetVersion,setResetVersion]=useState(0);
  const {addToCart,openCart}=useStore();
  const summary=evaluate(build);
  function addBuild() {
    if(!summary.ready) return;
    const components=slots.map(slot=>({slot,id:build[slot]!.id,name:build[slot]!.name}));
    addToCart({id:"pc-"+components.map(p=>p.id).join("_"), name:"Custom NEXORA PC", brand:"NEXORA",
      price:summary.total, isCatalog:true, visual:"workstation", components});
    openCart();
  }
  function reset() {
    setBuild({}); setActive("Processor"); setResetVersion(n=>n+1);
  }
  return <main className="pc-builder"><div className="pc-shell">
    <header className="pc-heading"><div><p className="eyebrow-code">M — CUSTOM PC</p><h1>Build Your PC</h1>
      <p className="pc-demo-note">Illustrative specs, power estimates, and INR pricing.</p></div>
      <div className="pc-progress"><span>{summary.count} / 8 selected</span>
        <div aria-hidden="true">{slots.map(slot=><i key={slot} className={build[slot]?"filled":""}/>)}</div></div>
    </header>
    <div className="pc-layout">
      <section aria-label="Component categories"><h2 className="pc-label">Components</h2>
        <div className="pc-sidebar">{slots.map(slot=>{
          const Icon=icons[slot];
          const conflict=summary.conflicts.some(c=>c.slots.includes(slot));
          return <button key={slot} aria-pressed={active===slot} className={conflict?"conflict":""} onClick={()=>setActive(slot)}>
            <Icon size={18}/><span>{slot}{build[slot] && <small>{build[slot].name}</small>}</span>
            {build[slot] && (conflict?<AlertTriangle aria-label="Incompatible" size={15} color="#b42339"/>:<Check aria-label="Compatible with current selections" size={15} color="#168653"/>)}
          </button>;
        })}</div>
      </section>
      <section aria-label="Product options"><div className="pc-section-title"><h2 className="pc-label">{active}</h2><span>{catalog[active].length} options</span></div>
        <div className="pc-options">{catalog[active].map(part=><button key={part.id}
          aria-pressed={build[active]?.id===part.id} onClick={()=>setBuild(prev=>({...prev,[active]:part}))}>
          <div className="pc-thumb"><img src={part.image ?? renders["../builder/renders/"+part.id+".webp"]} alt=""/><span className="pc-radio">{build[active]?.id===part.id && <Check size={12}/>}</span></div>
          <div className="pc-product">
            <strong>{part.family}</strong>
            <b>{part.name}</b>
            <span>{part.specs}</span>
            <span className="pc-price">{formatINR(part.priceINR)}</span>
          </div>
        </button>)}</div>
      </section>
      <section aria-label="Assembly and configuration"><h2 className="pc-label">Assembly preview</h2>
        <div className="pc-panel"><Suspense fallback={<div className="pc-stage">Loading assembly…</div>}><AssemblyViewport build={build} resetVersion={resetVersion}/></Suspense>
          <div className="pc-summary"><dl>
            <div><dt><Zap size={15} color="#aa7a06"/>Estimated power use</dt><dd>{summary.watts} W</dd></div>
            <div><dt>Power supply capacity</dt><dd>{summary.capacity == null ? "Select PSU" : `${summary.capacity} W`}</dd></div>
            {summary.headroom != null && (
              <div><dt>Power headroom</dt><dd>{summary.headroom} W</dd></div>
            )}
            <div><dt>Parts</dt><dd>{formatINR(summary.subtotal)}</dd></div>
            <div><dt>Build adjustment <small>4%</small></dt><dd className="saving">−{formatINR(summary.adjustment)}</dd></div>
            <div className="pc-total"><dt>Build total</dt><dd>{formatINR(summary.total)}</dd></div>
          </dl>
          {!!summary.conflicts.length && <ul className="pc-warnings" aria-live="polite">{summary.conflicts.map(c=><li key={c.message}>{c.message}</li>)}</ul>}
          <button className="pc-add" disabled={!summary.ready} onClick={addBuild}><ShoppingBag size={16}/>Add PC to Cart</button>
          <div className="pc-actions"><span>{summary.count<8?"Select all eight components.":summary.conflicts.length?"Resolve the fit conflicts above.":"Prototype configuration"}</span><button onClick={reset}>Start Again</button></div>
          </div>
        </div>
      </section>
    </div>
  </div></main>;
}
