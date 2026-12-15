import * as T from 'three';
import { blockBounds, locations } from '../data/locations.ts';
import { LOWER_ROWS, PERIMETER, ROWS, ovalPoint, step, type SectorId } from './layout.ts';
import { MeshBatch, mergedBoxes, metal } from './mesh.ts';
import { strip } from './rings.ts';

export function buildStands(){
  const group=new T.Group(),cement=new MeshBatch(),rails=new MeshBatch(),fascia=new MeshBatch();
  const proxyMaterial=new T.MeshBasicMaterial({side:T.DoubleSide});
  const activeMaterial=new T.MeshBasicMaterial({color:'#f5c33e',side:T.DoubleSide});
  const hitMeshes:T.Mesh[]=[],highlights=new Map<SectorId,T.Mesh>();
  const low=step(LOWER_ROWS),upper=step(LOWER_ROWS+1),last=step(ROWS);

  strip(cement,0,PERIMETER,47.7,47.7,.03,1.23,'#868581');
  strip(cement,0,PERIMETER,47.7,47.85,1.23,1.23,'#aeaaa1');
  strip(cement,0,PERIMETER,low.depth+low.width,57.1,low.height,low.height,'#a9a49b');
  strip(cement,0,PERIMETER,52.55,64.1,7.15,12.9,'#a4a198');
  strip(fascia,0,PERIMETER,52.55,52.55,7.15,7.92,'#51504c');
  strip(cement,0,PERIMETER,52.55,upper.depth,7.92,7.96,'#bdb9af');
  strip(cement,0,PERIMETER,last.depth+last.width,64.8,last.height,last.height,'#b3ada3');

  for(const stand of locations){
    const pick=new MeshBatch(),line=new MeshBatch();
    strip(line,stand.start,stand.end,47.73,47.98,1.255,1.255,'#ffffff');
    for(const block of stand.sections){
      for(let row=1;row<=ROWS;row++){
        const {depth,height,width,upper:high}=step(row);
        const first=row===1||row===LOWER_ROWS+1;
        const below=first?height-.06:step(row-1).height;
        strip(cement,block.start,block.end,depth,depth+width,height,height,row%2?'#b4b1a8':'#c1bcb0',2.6);
        strip(cement,block.start,block.end,depth,depth,below,height,'#999890',2.6);
        strip(pick,block.start,block.end,depth,depth+width,height+.042,height+.042,'#ffffff',3.6);
        const [a,b]=blockBounds(block,depth,high);
        if(stand.standing){
          const period=block.number%2===0?1:-1;
          const fade=.5+.24*Math.sin((row%12)*.47)*period;
          const edge=a+(b-a)*fade;
          const stripeEnd=Math.min(edge+(b-a)*.13,b);
          strip(fascia,a,edge,depth+.09,depth+width-.12,height+.022,height+.022,high?'#b69c50':'#b4a66c');
          strip(fascia,edge,stripeEnd,depth+.09,depth+width-.12,height+.022,height+.022,'#52514a');
          strip(fascia,stripeEnd,b,depth+.09,depth+width-.12,height+.022,height+.022,'#b19850');
        }
        if(!first){
          for(const [from,to] of [[block.start,a],[b,block.end]]){
            strip(cement,from,to,depth-width*.52,depth,height-.18,height-.18,'#c8c2b6',2.4);
          }
        }
        const end=high?ROWS:LOWER_ROWS;
        if(row%3===0&&row<end-2){
          const ahead=step(row+3);
          rails.beam(ovalPoint(a,depth+.17,height),ovalPoint(a,depth+.17,height+.86),.029,'#696c68');
          rails.beam(ovalPoint(a,depth+.17,height+.84),ovalPoint(a,ahead.depth+.17,ahead.height+.84),.025,'#a1a49d');
        }
      }
    }
    const proxy=pick.mesh(proxyMaterial,false);
    proxy.visible=false;
    proxy.userData.sector=stand.id;
    const glow=line.mesh(activeMaterial,false);
    glow.visible=false;
    hitMeshes.push(proxy);
    highlights.set(stand.id,glow);
    group.add(proxy,glow);
  }

  for(const [r,y] of [[47.72,1.23],[52.53,7.96],[64.5,last.height]]){
    for(let at=0;at<PERIMETER;at+=2.44){
      const end=Math.min(at+2.44,PERIMETER);
      rails.beam(ovalPoint(at,r,y),ovalPoint(at,r,y+1.02),.034,'#70736e');
      rails.beam(ovalPoint(at,r,y+.99),ovalPoint(end,r,y+.99),.036,'#8a8c87');
      rails.beam(ovalPoint(at,r,y+.24),ovalPoint(end,r,y+.24),.021,'#888b86');
      for(let n=1;n<=7;n++) {
        const s=at+(end-at)*n/8;
        rails.beam(ovalPoint(s,r,y+.24),ovalPoint(s,r,y+.97),.013,'#888b86');
      }
    }
  }
  const chairs=locations.filter(stand=>!stand.standing).flatMap(stand=>stand.seats.flat(2));
  const shape=mergedBoxes([
    {size:[.44,.10,.377],position:[0,.31,.018]},
    {size:[.43,.33,.07],position:[0,.46,-.14],pitch:-.10},
    {size:[.143,.245,.12],position:[0,.12,-.045]},
  ]);
  const mesh=new T.InstancedMesh(shape,new T.MeshStandardMaterial({roughness:.68}),chairs.length);
  const matrix=new T.Object3D(),colors=['#d9a92d','#ebbd40','#343735','#898884','#5e6060'].map(color=>new T.Color(color));
  chairs.forEach((seat,i)=>{
    matrix.position.set(...seat.position);
    matrix.rotation.y=seat.yaw;
    matrix.updateMatrix();
    mesh.setMatrixAt(i,matrix.matrix);
    const relative=(seat.row-1)%LOWER_ROWS;
    const wave=5.5+3.3*Math.sin(seat.station*.21);
    const press=seat.block.stand==='pacifico'&&[3,4].includes(seat.block.number)&&seat.row>LOWER_ROWS+7;
    const dark=Math.abs(relative-wave)<1.3;
    mesh.setColorAt(i,colors[press?4:dark?2:Math.abs(relative-wave)<2.08?3:i%5===0?1:0]);
  });
  mesh.receiveShadow=true;
  mesh.computeBoundingSphere();
  group.add(mesh,cement.mesh(),rails.mesh(metal,false),fascia.mesh(undefined,false));
  return {group,hitMeshes,highlights};
}
