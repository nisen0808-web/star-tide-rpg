import type {MapDef, EntityDef} from './types';
import type {Place,WorldView} from './world-types';

export interface WorldLayout {
  floor: Pick<MapDef,'grid'|'legend'|'music'|'battleBg'>;
  person:(person:Place,index:number)=>EntityDef|null;
  exit:(place:Place,index:number)=>EntityDef|null;
}

/** World IDs select a map. Tiles, entrances and encounter presentation belong to the host. */
export function projectLocation(v:WorldView, layout:WorldLayout):MapDef {
  if (!v.location) throw Error('no_location');
  const {grid}=layout.floor;
  const entities:EntityDef[]=[];
  const add=(e:EntityDef|null)=>{
    if(!e)return;
    if(!Number.isSafeInteger(e.x)||!Number.isSafeInteger(e.y)||
       e.x<0||e.y<0||!grid[e.y]?.[e.x]||entities.some(row=>row.id===e.id))
      throw Error('invalid_world_layout');
    entities.push(e);
  };
  v.surroundings.people.filter(p=>!p.current).forEach((p,i)=>add(layout.person(p,i)));
  v.surroundings.neighbors.forEach((p,i)=>add(layout.exit(p,i)));
  return { ...layout.floor, id:v.location.id, name:v.location.name||v.location.id, entities };
}
