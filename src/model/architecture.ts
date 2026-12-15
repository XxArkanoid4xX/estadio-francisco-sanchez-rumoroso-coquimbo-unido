import * as T from 'three';
import { PERIMETER, STREET, ovalPoint, facing } from './layout.ts';
import { MeshBatch, metal } from './mesh.ts';
import { strip } from './rings.ts';

function sign(text:string,color:string,ink:string,width:number,height:number,at:[number,number,number],yaw:number) {
  const canvas=document.createElement('canvas');
  canvas.width=768;canvas.height=188;
  const g=canvas.getContext('2d')!;
  g.fillStyle=color;g.fillRect(0,0,768,188);
  g.fillStyle=ink;g.font='700 53px system-ui';g.textAlign='center';g.textBaseline='middle';
  g.fillText(text,384,94,735);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const panel=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map,roughness:.79}));
  panel.position.set(...at);panel.rotation.y=yaw;
  return panel;
}

export function buildArchitecture(){
  const group=new T.Group(),structure=new MeshBatch(),steel=new MeshBatch(),panels=new MeshBatch();
  const t=STREET,frames=34;
  strip(structure,0,PERIMETER,65.4,67.8,5.08,5.08,'#908f84',2.3);
  strip(structure,0,PERIMETER,65.9,65.9,t+.12,7.35,'#77756a',2.2);
  strip(structure,0,PERIMETER,67.8,67.8,t-.38,t+.13,'#828279',2.2);
  for(let i=0;i<frames;i++){
    const begin=PERIMETER*i/frames,end=PERIMETER*(i+1)/frames;
    const middle=(begin+end)/2;
    const yaw=facing(middle);
    const pier=ovalPoint(begin,67.2,t+1.20);
    structure.box(pier,[.91,2.45,.92],'#9f9d91',yaw);
    const isGate=i%3===0||i>=22&&i<=25;
    panels.box(ovalPoint(middle,66.02,t+1.05),[isGate?4.0:2.64,2.17,.32],isGate?'#2e322e':'#4e4e46',yaw);
    if(isGate){
      panels.box(ovalPoint(middle,66.22,t+2.28),[4.32,.24,.29],'#caa33b',yaw);
      for(let j=0;j<4;j++){
        structure.box(ovalPoint(middle,66.5+j*.64,t+.18-j*.105),[4.5,.28,.72],'#a8a492',yaw);
      }
      for(const offset of [-1.9,1.9]){
        steel.beam(ovalPoint(middle+offset,66.51,t+.16),ovalPoint(middle+offset,66.51,t+1.12),.036,'#aeb0a2');
        steel.beam(ovalPoint(middle+offset,66.51,t+1.12),ovalPoint(middle+offset,69,t+.73),.036,'#aeb0a2');
      }
    }
  }

  // Palco y casetas en la parte posterior de Pacífico.
  structure.box([-64.1,12.97,0],[3.9,1.94,37.3],'#aaa298');
  structure.box([-64.4,14.78,0],[4.65,.31,38.7],'#bab5aa');
  panels.box([-62.10,14.01,0],[.16,1.28,36.5],'#363e3b');
  for(let z=-17.1;z<18;z+=3.12){
    structure.box([-61.98,14.05,z],[.17,1.42,.17],'#a5a69c');
  }
  group.add(sign('FRANCISCO SÁNCHEZ RUMOROSO','#282b27','#f8d36b',14.8,1.65,[-68.0,7.11,-13],-Math.PI/2));

  const board=ovalPoint(433,60.6,15.05);
  const [x,y,z]=board;
  const angle=Math.atan2(-x,-z);
  structure.box(board,[7.5,3.45,.42],'#282e2c',angle);
  group.add(sign('COQUIMBO UNIDO','#19201d','#efcd72',7.04,3.08,[x+Math.sin(angle)*.23,y,z+Math.cos(angle)*.23],angle));

  for(const z of [-11.3,11.3]){
    structure.box([-35.39,.18,z],[2.12,.34,7.96],'#878678');
    panels.box([-35.77,.54,z],[.66,.25,7.54],'#a08230');
    for(const end of [-1,1]){
      const edge=z+end*3.91;
      steel.beam([-36.42,.13,edge],[-36.42,1.89,edge],.049,'#a5a69d');
      steel.beam([-36.42,1.89,edge],[-34.54,2.03,edge],.043,'#bcbcb1');
    }
    panels.quad([-36.42,1.89,z-3.92],[-34.54,2.03,z-3.92],[-34.54,2.03,z+3.92],[-36.42,1.89,z+3.92],'#82918a');
  }

  group.add(structure.mesh(),steel.mesh(metal,false),panels.mesh(undefined,false));
  return group;
}
