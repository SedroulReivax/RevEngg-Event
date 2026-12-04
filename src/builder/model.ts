import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Part, Slot } from "./configuration";

export const mounts: Record<Slot, [number,number,number]> = {
  Case: [0,0,0], Motherboard: [-1.52,-.82,-.67], Processor: [-.55,1.01,-.53],
  Memory: [.14,1.01,-.48], Cooler: [-.55,1.01,-.45], Storage: [-.65,.15,-.52],
  "Graphics Card": [-1.56,-.21,-.49], "Power Supply": [-1.55,-1.64,-.61],
};
export const offsets: Record<Slot, [number,number,number]> = {
  Case: [.5,0,-.65], Motherboard: [-.5,.22,.1], Processor: [-.94,1.02,.98],
  Memory: [1,1,.99], Cooler: [-1.38,.42,2.06], Storage: [.85,-.32,1.72],
  "Graphics Card": [-.62,-.66,1.4], "Power Supply": [-1.02,-.32,.7],
};

const steel = "#555866", graphite = "#24262f", black = "#16171e", silver = "#bfc2c9", violet = "#9660ee";
const boxGeometry = new T.BoxGeometry();
const cylinderGeometry = new T.CylinderGeometry(1,1,1,32);
const ringGeometry = new T.TorusGeometry(1,.048,6,48);
const blade = new T.Shape();
blade.moveTo(.14,-.09);
blade.bezierCurveTo(.45,-.16,.94,.01,.94,.31);
blade.bezierCurveTo(.66,.36,.41,.14,.16,.17);
blade.closePath();
const bladeGeometry = new T.ExtrudeGeometry(blade,{depth:.04,bevelEnabled:false,curveSegments:7});
type Point = [number,number,number];

export function createModel(part: Part) {
  const bins = new Map<string,T.BufferGeometry[]>();
  const p = part.profile;
  function stamp(geo:T.BufferGeometry, color:string, xyz:Point, size:Point, rotation:Point=[0,0,0]) {
    const matrix = new T.Matrix4().compose(new T.Vector3(...xyz),
      new T.Quaternion().setFromEuler(new T.Euler(...rotation)), new T.Vector3(...size));
    const list = bins.get(color) ?? [];
    list.push(geo.clone().applyMatrix4(matrix));
    bins.set(color,list);
  }
  function box(x:number,y:number,z:number,w:number,h:number,d:number,c:string,rot=0) {
    stamp(boxGeometry,c,[x,y,z],[w,h,d],[0,0,rot]);
  }
  function disc(x:number,y:number,z:number,r:number,d:number,c:string) {
    stamp(cylinderGeometry,c,[x,y,z],[r,d,r],[Math.PI/2,0,0]);
  }
  function ring(x:number,y:number,z:number,r:number,c:string) {
    stamp(ringGeometry,c,[x,y,z],[r,r,r]);
  }
  function fan(x:number,y:number,z:number,r:number,trim:string) {
    disc(x,y,z,r,.042,black);
    ring(x,y,z+.05,r*.97,trim);
    for(let i=0;i<9;i++) stamp(bladeGeometry,graphite,[x,y,z+.043],[r,r,r],[0,0,i*Math.PI*2/9]);
    disc(x,y,z+.08,r*.25,.06,steel);
    disc(x,y,z+.12,r*.13,.02,black);
  }
  switch(part.slot) {
    case "Case": {
      const right = (p.clearance ?? 3.15)-1.22;
      const front = (p.coolerClearance ?? 1.2)-.22;
      const left = -1.78, back = -.88, width = right-left, depth = front-back;
      const cx = (left+right)/2, cz = (back+front)/2;
      for(const y of [-1.84,1.94]) box(cx,y,cz,width,.09,depth,graphite);
      box(cx,.04,back,width,3.85,.055,steel);
      for(const x of [left,right]) for(const z of [back,front]) {
        box(x,.04,z,.085,3.85,.085,graphite);
        box(x,-1.95,z*.8,.26,.16,.32,black);
      }
      // Recessed intake behind the front fascia and slotted roof.
      for(let i=0;i<22;i++) box(right,i*.168-1.7,cz,.12,.065,depth,graphite);
      for(let i=0;i<19;i++) box(cx+.1+(i-9)*.13,1.996,cz,.068,.014,depth*.69,black);
      for(let i=0;i<6;i++) box(left+.05,-.82+i*.12,cz,.08,.055,depth*.65,steel);
      box(cx,-1.02,cz,width,.055,depth,steel);
      box(cx,-1.1,front,width,.16,.045,graphite);
      for(let i=0;i<3;i++) box(right-.23,2.002,front-.31-i*.22,.09,.014,.15,black);
      break;
    }
    case "Motherboard": {
      const w=p.boardWidth ?? 2.48;
      box(w/2,1.28,0,w,2.56,.08,"#246048");
      for(let i=0;i<22;i++) {
        const x=.17+i*.09, h=.22+(i%5)*.09;
        box(x,h/2+.08,.044,.012,h,.008,"#9eaa79");
        box(x+.08,h+.15,.044,.012,.22,.008,"#9eaa79",-.72);
      }
      box(.97,1.83,.07,.56,.59,.08,silver);
      box(.97,1.83,.121,.45,.47,.03,black);
      for(let i=0;i<4;i++) {
        const x=1.66+i*.145;
        box(x,1.83,.09,.092,1.08,.13,black);
        for(const y of [1.28,2.38]) box(x,y,.14,.098,.12,.09,silver);
      }
      for(const y of [.35,.61]) {
        box(.94,y,.09,1.48,.093,.14,graphite);
        box(.94,y,.165,1.37,.023,.013,black);
      }
      for(let i=0;i<5;i++) box(.14,1.28+i*.24,.17,.31,.19,.29,silver);
      for(let i=0;i<13;i++) box(.4+i*.085,2.35,.16,.05,.28,.23,steel);
      for(let i=0;i<7;i++) disc(.51,1.18+i*.116,.12,.048,.12,silver);
      for(const x of [.09,w-.1]) for(const y of [.1,2.45]) disc(x,y,.056,.032,.02,silver);
      box(w-.14,1,.13,.17,.54,.18,black);
      break;
    }
    case "Processor":
      box(0,0,0,.49,.51,.045,"#245649");
      box(0,0,.039,.431,.455,.04,p.finish ?? black);
      for(let i=0;i<8;i++) box(-.18+i*.05,-.242,.025,.028,.022,.008,"#ccad68");
      box(-.137,.158,.065,.047,.017,.009,silver);
      break;
    case "Memory":
      for(let i=0;i<(p.modules ?? 2);i++) {
        const x=i*((p.modules ?? 2)===2?.29:.145);
        box(x,0,.09,.052,1,.2,"#29362b");
        box(x,0,.19,.09,1.01,.24,"#6642ad");
        box(x,0,.327,.096,.94,.04,"#ad91ff");
        for(let j=0;j<6;j++) box(x,.39-j*.155,.29,.099,.075,.1,violet);
      }
      break;
    case "Cooler": {
      const h=p.height ?? .65;
      for(let i=0;i<14;i++) box(0,0,.08+i*(h-.16)/14,.85,.84,.028,steel);
      for(const x of [-.28,.28]) for(const y of [-.31,.31]) disc(x,y,h/2,.036,h,"#ad8b72");
      box(0,0,h-.04,.89,.89,.09,"#694b99");
      fan(0,0,h,.42,violet);
      for(const x of [-.38,.38]) for(const y of [-.38,.38]) disc(x,y,h+.015,.021,.02,silver);
      break;
    }
    case "Graphics Card": {
      const l=p.length ?? 2.32, count=p.fans ?? 2;
      box(l/2,0,.3,l,.1,.62,graphite);
      box(.93,.02,0,1.22,.045,.11,"#b29650");
      box(l/2,-.24,.66,l,.64,.24,steel);
      box(l/2,-.24,.803,l-.05,.6,.06,graphite);
      for(let i=0;i<count;i++) fan((i+.5)*l/count,-.23,.85,.285,silver);
      box(l/2,.096,.69,l-.22,.028,.07,violet);
      box(.025,-.2,.34,.06,.83,.85,silver);
      for(let i=0;i<11;i++) box(.32+i*.14,-.1,.45,.048,.18,.34,black);
      break;
    }
    case "Power Supply": {
      const l=p.length ?? 1.4;
      box(l/2,.2,.58,l,.71,1.18,black);
      fan(l*.65,.21,1.18,.29,graphite);
      for(let i=0;i<6;i++) box(l*.65,.01+i*.077,1.31,.59,.018,.025,graphite);
      for(let i=0;i<4;i++) box(.16,.03+i*.09,1.18,.18,.04,.03,steel);
      break;
    }
    case "Storage":
      box(0,0,0,.96,.236,.043,p.finish ?? graphite);
      for(let i=0;i<3;i++) box(-.29+i*.243,0,.045,.196,.188,.049,black);
      disc(.425,0,.03,.04,.02,silver);
      for(let i=0;i<8;i++) box(-.49,-.09+i*.025,0,.066,.018,.028,"#c8ae65");
      break;
  }
  const group = new T.Group();
  for(const [color, chunks] of bins) {
    // Normalise indexed and non-indexed primitives before batching by finish.
    const buffers = chunks.map(g => g.index ? g.toNonIndexed() : g);
    const geometry = mergeGeometries(buffers)!;
    const mesh = new T.Mesh(geometry,new T.MeshStandardMaterial({
      color, roughness:.46, metalness:.38,
    }));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    for(const g of new Set([...chunks,...buffers])) g.dispose();
  }
  const badges: Partial<Record<Slot, [Point,number]>> = {
    Processor:[[0,.015,.065],.34],
    "Power Supply":[[.25,.41,1.176],.38],
    Storage:[[0,0,.072],.44],
    "Graphics Card":[[(p.length ?? 2.32)*.5,.075,.85],.46],
  };
  const badge=badges[part.slot];
  if(badge) {
    const canvas=document.createElement("canvas");
    canvas.width=512; canvas.height=132;
    const ink=canvas.getContext("2d")!;
    ink.fillStyle="#e0dfe4";
    ink.font="bold 58px sans-serif";
    ink.fillText(part.family,10,61);
    ink.font="28px monospace";
    ink.fillText(part.slot==="Processor"?"INTEL  /  "+part.name.slice(-2):part.name,12,108);
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    const plate=new T.Mesh(new T.PlaneGeometry(badge[1],badge[1]*132/512),
      new T.MeshStandardMaterial({map,transparent:true,alphaTest:.35}));
    plate.position.fromArray(badge[0]);
    group.add(plate);
  }
  return group;
}

export function disposeModel(group:T.Object3D) {
  group.traverse(obj => {
    if(obj instanceof T.Mesh) {
      obj.geometry.dispose();
      obj.material.map?.dispose();
      obj.material.dispose();
    }
  });
}
