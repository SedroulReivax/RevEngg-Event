import { useEffect, useRef, useState } from "react";
import { Box, Minus, Plus, RotateCcw, Rotate3d } from "lucide-react";
import { inspectionOrder, type Build, type Slot } from "./configuration";
import { assemblyScene } from "./scene";

export default function AssemblyViewport({build,resetVersion}:{build:Build;resetVersion:number}) {
  const host=useRef<HTMLDivElement>(null);
  const scene=useRef<ReturnType<typeof assemblyScene>|null>(null);
  const [failed,setFailed]=useState(false);
  const [spread,setSpread]=useState(0);
  const [inspect,setInspect]=useState<Slot|null>(null);
  const preview=!Object.keys(build).length;
  useEffect(()=>{
    if(!host.current) return;
    try { scene.current=assemblyScene(host.current); }
    catch { setFailed(true); }
    return ()=>{ scene.current?.dispose(); scene.current=null; };
  },[]);
  useEffect(()=>{ scene.current?.update(build); },[build]);
  useEffect(()=>{ scene.current?.reset(); setSpread(0); setInspect(null); },[resetVersion]);
  useEffect(()=>{ scene.current?.explode(spread); },[spread]);
  const visibleInspect=inspect && (preview || build[inspect]) ? inspect : null;
  useEffect(()=>{ scene.current?.inspect(visibleInspect); },[visibleInspect]);
  return <>
    <div className="pc-stage">
      <div className="pc-scene" ref={host} role="img" aria-label="Interactive 3D PC assembly"/>
      <div className="pc-stage-title"><Box size={14}/>{preview?"Reference assembly":"Your assembly"}</div>
      {failed && <p className="pc-fallback">Enable WebGL in your browser to view the assembly.</p>}
      <div className="pc-orbit"><Rotate3d size={14}/> Drag to rotate</div>
      <div className="pc-tools">
        <button aria-label="Zoom in" onClick={()=>scene.current?.zoom(.86)}><Plus/></button>
        <button aria-label="Zoom out" onClick={()=>scene.current?.zoom(1.16)}><Minus/></button>
        <button aria-label="Reset view" onClick={()=>scene.current?.reset()}><RotateCcw/></button>
      </div>
    </div>
    <div className="pc-inspect">
      <label htmlFor="pc-spread">Exploded view <output>{spread}%</output></label>
      <input id="pc-spread" type="range" min="0" max="100" value={spread} onChange={e=>setSpread(e.target.valueAsNumber)}/>
      <div className="pc-inspection-label">Inspect component</div>
      <div className="pc-chips">{inspectionOrder.map(slot=><button key={slot} disabled={!preview && !build[slot]}
        aria-pressed={visibleInspect===slot} onClick={()=>setInspect(visibleInspect===slot?null:slot)}>{slot}</button>)}</div>
    </div>
  </>;
}