import * as T from 'three';
import { PERIMETER, ROOF_OUTER, STREET, ovalPoint, type Point } from './layout.ts';
import { MeshBatch, metal } from './mesh.ts';
import { strip } from './rings.ts';

const PANELS=68;

function membrane(station:number,u:number,v:number) {
  const angle=v*Math.PI*.5;
  const wave=Math.sin(Math.PI*u);
  const height=18.0+.53*Math.sin(station*Math.PI*4/PERIMETER)-9.7*(1-Math.cos(angle));
  const radius=54.8+(ROOF_OUTER-54.8)*Math.sin(angle)+1.6*wave*Math.sin(Math.PI*v);
  return ovalPoint(station,radius,height+.94*wave*Math.sin(Math.PI*v)-.36*wave*v*v);
}

export function buildRoof(){
  const group=new T.Group(),fabric=new MeshBatch(),ribs=new MeshBatch(),columns=new MeshBatch();
  const length=PERIMETER/PANELS;
  for(let i=0;i<PANELS;i++){
    const from=i*length,to=(i+1)*length;
    const at=(u:number,v:number)=>membrane(from+length*u,u,v);
    for(let j=0;j<7;j++){
      const a=.017+.966*j/7,b=.017+.966*(j+1)/7;
      for(let k=0;k<10;k++){
        const inner=k/10,outer=(k+1)/10;
        const shade=k<3?'#f3f1e7':i%5===1?'#dcded8':'#e9e9df';
        fabric.quad(at(a,inner),at(b,inner),at(b,outer),at(a,outer),shade);
      }
    }

    for(let v=0;v<14;v++){
      const a=v/14,b=(v+1)/14;
      const p=at(0,a),q=at(0,b);
      ribs.beam(p,q,.085,'#e7e8e1');
      const under=(x:Point):Point=>[x[0],x[1]-.52,x[2]];
      ribs.beam(under(p),under(q),.054,'#bfc2b8');
      ribs.beam(p,under(q),.035,'#c7cbc2');
    }
    for(const radial of [0,.38,.80]){
      ribs.beam(at(0,radial),at(1,radial),.071,'#e1e3dd');
    }
    const support=ovalPoint(from,67.5,STREET);
    const top=ovalPoint(from,67.2,10.3);
    columns.beam(support,top,.43,'#a19e95');
    ribs.beam(top,at(0,.725),.18,'#acb3ad');
    ribs.beam(ovalPoint(from,64.2,9.95),at(0,.37),.12,'#c5c8be');
    if(i%2===0){
      strip(columns,from,to,64.8,67.35,9.43,9.43,'#a19a8d',2.6);
      columns.beam(ovalPoint(from,65.1,STREET),ovalPoint(from,65.1,9.44),.36,'#8e8e85');
    }
  }
  const textile=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.86,vertexColors:true});
  group.add(columns.mesh(),ribs.mesh(metal,false),fabric.mesh(textile));
  return group;
}
