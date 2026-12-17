import * as T from 'three';
import { artificialPower, type SolarReading } from './solar.ts';
import { ovalPoint, SECTORS, facing } from './layout.ts';
import { MeshBatch, metal } from './mesh.ts';

export type LightMode='day'|'night';

export function buildLighting(shadows:boolean){
  const group=new T.Group(),rails=new MeshBatch(),lamps=new MeshBatch();
  const fill=new T.HemisphereLight('#dbe9fb','#ae8f73',1.64);
  const sun=new T.DirectionalLight('#ffe6c8',2.19);
  sun.position.set(-83,111,53);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(shadows ? 1536 : 1024);
  Object.assign(sun.shadow.camera,{left:-105,right:105,top:122,bottom:-122,near:1,far:350});
  sun.shadow.bias=-.00018;
  sun.shadow.normalBias=.14;
  sun.shadow.autoUpdate=false;
  sun.shadow.needsUpdate=true;
  const glow=new T.MeshStandardMaterial({vertexColors:true,emissive:'#e0e9ff',emissiveIntensity:0,roughness:.62});
  const lights:T.SpotLight[]=[];
  for(const side of SECTORS.filter(stand=>!stand.curved)){
    const west=side.id==='pacifico';
    const y=18.03;
    for(let i=0;i<22;i++){
      const s=side.start+33+(side.end-side.start-66)*i/21;
      const d=west?54.78:54.8;
      rails.box(ovalPoint(s,d,y),[1.83,.31,.36],'#b9b6b0',facing(s));
      lamps.box(ovalPoint(s,d-.2,y-.06),[1.55,.21,.12],'#f2eddf',facing(s));
    }
    for(const fraction of [.21,.5,.79]){
      const point=ovalPoint(side.start+(side.end-side.start)*fraction,west?54.6:54.7,17.95);
      const light = new T.SpotLight('#e7ecff', 0, 180, .76, .9, 1.42);
      light.position.set(...point);
      light.target.position.set(west ? 13 : -13, 0, point[2] * .8);
      light.castShadow = west ? point[2] > 20 : point[2] < -20;
      if (light.castShadow) {
        light.shadow.mapSize.setScalar(shadows ? 1024 : 512);
        light.shadow.camera.near = 2.5;
        light.shadow.camera.far = 142;
        light.shadow.normalBias = 0.1;
        light.shadow.bias = -.00027;
        light.shadow.intensity = .67;
      }
      group.add(light,light.target);
      lights.push(light);
    }
  }
  group.add(rails.mesh(metal,false),lamps.mesh(glow,false),fill,sun,sun.target);
  function setMode(mode: LightMode, light?: SolarReading) {
    const power = light ? artificialPower(light.altitude) : mode === 'night' ? 1 : 0;
    const daylight = light ? T.MathUtils.smoothstep(light.altitude, -7, 14) : 1 - power;
    fill.color.set('#aeb9e5').lerp(new T.Color('#dbe9fb'), daylight);
    fill.groundColor.set('#564e67').lerp(new T.Color('#ae8f73'), daylight);
    fill.intensity = T.MathUtils.lerp(1.04, 1.64, daylight);
    if (light) sun.position.set(...light.direction).multiplyScalar(187);
    else sun.position.set(-83, 111, 53);
    sun.visible = light ? light.altitude > 0 : mode === 'day';
    sun.intensity = light ? 2.78 * Math.pow(Math.max(0, light.direction[1]), .52) : 2.19;
    sun.color.set(light && light.altitude < 15 ? '#ffd4ae' : '#ffe6c8');
    sun.shadow.needsUpdate = sun.visible;
    glow.emissiveIntensity = 3.45 * power;
    for (const projector of lights) {
      projector.visible = power > .002;
      projector.intensity = (projector.castShadow ? 691 : 530) * power;
    }
  }
  return {group,setMode};
}
