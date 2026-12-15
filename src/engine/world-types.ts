/** Committed player projection. World data is not copied into a local RPG save. */
export type WorldIntent = {id:string; type:string; payload:Record<string,unknown>};
export interface WorldReceipt {
  id:string;
  status:'pending'|'applied';
  result:null|{status:string; outcome:Record<string,unknown>};
}
export type Place = {id:string; name:string|null};
export type WorldGoods = {
  definitionId:string; name:string|null; type:string|null; slot:string|null;
  quantity:number; stats:Record<string,number>; effects:Record<string,number>;
};
export type WorldItem = WorldGoods & {id:string; equipped:boolean};
export type WorldShop = Place & {locationId:string; stock:(WorldGoods & {price:number})[]};
export interface WorldView {
  worldId:string; revision:number; tick:number;
  player:Place & {controlMode:string;status:string};
  character:null | (Place & {status:string; stats:Record<string,number>;
    resources:Record<string,number>;actionState:{experience:number;lastTick:number}|null});
  location:Place|null;
  surroundings:{neighbors:Place[]; people:(Place & {current:boolean})[];
    organizations:(Place & {memberCount:number})[];
    events:{id:string;type:string;tick:number|null;actors:Place[]}[]};
  inventory:{items:WorldItem[];shops:WorldShop[];equipment:Record<string,string>};
  actionRules:Record<string,unknown>;
}
export interface WorldPort {
  read():Promise<WorldView>;
  submit(input:WorldIntent):Promise<WorldReceipt>;
  receipt(id:string):Promise<WorldReceipt>;
}
