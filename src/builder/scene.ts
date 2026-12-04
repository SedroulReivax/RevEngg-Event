import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { catalog, slots, type Build, type Slot } from "./configuration";
import { createModel, disposeModel, mounts, offsets } from "./model";

export function assemblyScene(host: HTMLDivElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.setClearColor(0,0);
  host.appendChild(renderer.domElement);
  const scene = new T.Scene();
  const studio=new RoomEnvironment();
  const reflections=new T.PMREMGenerator(renderer);
  const environment=reflections.fromScene(studio,.05);
  scene.environment=environment.texture;
  scene.environmentIntensity=.82;
  studio.dispose();
  reflections.dispose();
  const camera = new T.PerspectiveCamera(32,1,.05,80);
  const controls = new OrbitControls(camera,renderer.domElement);
  controls.enablePan = false;
  controls.minPolarAngle = .24;
  controls.maxPolarAngle = Math.PI*.82;
  controls.minDistance = 4;
  controls.maxDistance = 23;
  const key = new T.DirectionalLight("#ddc6ff",3.7);
  key.position.set(-4,7,5);
  key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  key.shadow.normalBias=.015;
  scene.add(key,new T.HemisphereLight("#f0eaff","#9b88af",2.2));
  const rim = new T.DirectionalLight("#c19aff",2.6);
  rim.position.set(4,3,-2);
  scene.add(rim);
  const floor = new T.Mesh(new T.PlaneGeometry(100,100),new T.ShadowMaterial({opacity:.16}));
  floor.rotation.x=-Math.PI/2;
  floor.position.y=-2.35;
  floor.receiveShadow=true;
  scene.add(floor);
  type Entry = { id:string; slot:Slot; mesh:T.Group; entered:number; leaving?:number; ghost:boolean };
  const entries = new Map<Slot,Entry>();
  const outgoing = new Set<Entry>();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let spread=0, inspected:Slot|null=null, frame=0, disposed=false;
  const duration=reduced?1:320;
  function invalidate() {
    if(!frame && !disposed) frame=requestAnimationFrame(render);
  }
  function render(now:number) {
    frame=0;
    let moving=false;
    for(const entry of [...entries.values(),...outgoing]) {
      const { mesh,slot,leaving }=entry;
      const t=Math.min(1,Math.max(0,(now-(leaving ?? entry.entered))/duration));
      if(leaving != null && t===1) {
        scene.remove(mesh); disposeModel(mesh); outgoing.delete(entry); continue;
      }
      const fade=leaving == null ? 1-(1-t)**3 : (1-t)**2;
      moving ||= t<1;
      mesh.position.fromArray(mounts[slot]);
      const direction = offsets[slot];
      mesh.position.x += direction[0]*spread;
      mesh.position.y += direction[1]*spread+(1-fade)*.15;
      mesh.position.z += direction[2]*spread+(1-fade)*.48;
      const focused=inspected===slot;
      mesh.traverse(obj => {
        if(!(obj instanceof T.Mesh)) return;
        const mat=obj.material as T.MeshStandardMaterial;
        mat.opacity=fade*(entry.ghost && !focused ? .16 : 1);
        mat.transparent=mat.opacity<.995;
        mat.depthWrite=!mat.transparent;
        // Reveal the inspected chip through an installed cooler.
        const reveal=focused && (slot==="Processor" || slot==="Storage") && spread<.35;
        mat.depthTest=!reveal;
        obj.renderOrder=reveal?4:0;
        mat.emissive.setHex(focused?0x7433d1:0);
        mat.emissiveIntensity=.75;
        obj.castShadow=!entry.ghost && fade>.6;
      });
    }
    renderer.render(scene,camera);
    if(moving) invalidate();
  }
  function reset() {
    const distance=10.5*Math.max(1,1/camera.aspect);
    camera.position.set(.48,.30,1).normalize().multiplyScalar(distance);
    controls.target.set(0,0,0);
    camera.zoom=1/(1+.24*spread);
    camera.updateProjectionMatrix();
    controls.update();
    invalidate();
  }
  function resize() {
    const {width,height}=host.getBoundingClientRect();
    if(!width || !height) return;
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
    invalidate();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(host);
  resize(); reset();
  controls.addEventListener("change",invalidate);
  return {
    update(build:Build) {
      const preview=Object.keys(build).length===0;
      const now=performance.now();
      for(const slot of slots) {
        const part=build[slot] ?? (preview || slot==="Case" ? catalog[slot][0] : undefined);
        const ghost=!preview && !build[slot];
        const old=entries.get(slot);
        if(old && old.id===part?.id) { old.ghost=ghost; continue; }
        if(old) { old.leaving=now; outgoing.add(old); entries.delete(slot); }
        if(part) {
          const mesh=createModel(part);
          entries.set(slot,{slot,id:part.id,mesh,ghost,entered:now});
          scene.add(mesh);
        }
      }
      invalidate();
    },
    inspect(slot:Slot|null) { inspected=slot; invalidate(); },
    explode(value:number) {
      spread=value/100;
      camera.zoom=1/(1+.24*spread);
      camera.updateProjectionMatrix();
      invalidate();
    },
    zoom(factor:number) {
      const offset=camera.position.clone().sub(controls.target);
      camera.position.copy(controls.target).add(offset.setLength(T.MathUtils.clamp(offset.length()*factor,4,23)));
      controls.update(); invalidate();
    },
    reset,
    dispose() {
      disposed=true; cancelAnimationFrame(frame); observer.disconnect(); controls.dispose();
      disposeModel(scene); environment.dispose(); key.shadow.dispose();
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}
