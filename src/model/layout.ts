export type Point = [x:number,y:number,z:number];
export type SectorId = 'pacifico'|'andes'|'norte'|'sur';
export const FIELD={width:68,length:105} as const;
export const STRAIGHT=84.39;
export const TRACK={inner:36.5,lane:1.22,lanes:8,outer:46.26} as const;
export const DATUM_RADIUS=55;
const bend=Math.PI*DATUM_RADIUS;
const shoulder=21;
export const PERIMETER=2*(STRAIGHT+bend);
export const STREET=5.0;
export const NORTH_BEARING=337;
export const LOWER_ROWS=12;
export const UPPER_ROWS=11;
export const ROWS=LOWER_ROWS+UPPER_ROWS;
export const ROOF_OUTER=68.9;

export interface Stand {
  id:SectorId;
  label:string;
  name:string;
  start:number;
  end:number;
  detail:string;
  curved:boolean;
  standing:boolean;
}

export const SECTORS:readonly Stand[]=[
  {id:'pacifico',label:'Pacífico',name:'Tribuna Pacífico',start:STRAIGHT+bend-shoulder,end:STRAIGHT*2+bend+shoulder,curved:false,standing:false,
    detail:'Tribuna poniente, con la marquesina y el volumen central de palco y prensa.'},
  {id:'andes',label:'Andes',name:'Tribuna Andes',start:-shoulder,end:STRAIGHT+shoulder,curved:false,standing:false,
    detail:'Tribuna oriente. Sus dos plateas se abren hacia la cancha y la marquesina de enfrente.'},
  {id:'norte',label:'Norte',name:'Galería Norte',start:STRAIGHT+shoulder,end:STRAIGHT+bend-shoulder,curved:true,standing:true,
    detail:'Observación de pie detrás del arco norte, hacia calle Carmona.'},
  {id:'sur',label:'Sur',name:'Galería Sur',start:STRAIGHT*2+bend+shoulder,end:PERIMETER-shoulder,curved:true,standing:true,
    detail:'Observación de pie detrás del arco sur, con la curva de la pista en primer plano.'},
];

export function ovalPoint(station:number,radius:number,height:number):Point {
  let s=((station%PERIMETER)+PERIMETER)%PERIMETER;
  if(s<STRAIGHT)return [radius,height,STRAIGHT/2-s];
  s-=STRAIGHT;
  if(s<bend)return [radius*Math.cos(s/DATUM_RADIUS),height,-STRAIGHT/2-radius*Math.sin(s/DATUM_RADIUS)];
  s-=bend;
  if(s<STRAIGHT)return [-radius,height,-STRAIGHT/2+s];
  s-=STRAIGHT;
  return [-radius*Math.cos(s/DATUM_RADIUS),height,STRAIGHT/2+radius*Math.sin(s/DATUM_RADIUS)];
}

export function turnAt(station:number) {
  const s=((station%PERIMETER)+PERIMETER)%PERIMETER;
  return (s>=STRAIGHT&&s<STRAIGHT+bend)||s>=2*STRAIGHT+bend;
}

export function facing(station:number) {
  const [x,,z]=ovalPoint(station,1,0);
  const [ox,,oz]=ovalPoint(station,0,0);
  return Math.atan2(ox-x,oz-z);
}

export function step(row:number) {
  if(row<=LOWER_ROWS)return {depth:47.85+(row-1)*.705,height:1.23+(row-1)*.395,width:.705,upper:false};
  return {depth:53.0+(row-LOWER_ROWS-1)*.88,height:7.96+(row-LOWER_ROWS-1)*.51,width:.88,upper:true};
}

export function focusPoint(sector:Stand) {
  return ovalPoint((sector.start+sector.end)/2,55,7.6);
}
