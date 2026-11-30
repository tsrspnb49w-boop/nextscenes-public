export type FirstReadsRelease={serialNumber:number;authorizedAt:string};
type LocalStore=Pick<Storage,"getItem"|"setItem">;
export function isRecentFirstReadsRelease(r:FirstReadsRelease|null,now:number) {
  if(!r||!Number.isSafeInteger(r.serialNumber)||r.serialNumber<1)return false;
  const at=Date.parse(r.authorizedAt);
  // Historical name: no age cutoff for authorized serials.
  return Number.isFinite(at)&&at<=now;
}
function key(id:string){return /^[a-f0-9]{24}$/i.test(id)?"ns.firstReads.read.v1:"+id.toLowerCase():"";}
export function hasAcknowledgedRelease(id:string,n:number,storage:LocalStore){
  const k=key(id);if(!k||!Number.isSafeInteger(n)||n<1)return false;
  try{return JSON.parse(storage.getItem(k)||"null")?.serialNumber===n;}catch{return false;}
}
export function acknowledgeRelease(id:string,n:number,storage:LocalStore){
  const k=key(id);if(!k||!Number.isSafeInteger(n)||n<1)return false;
  try{
    const previous=JSON.parse(storage.getItem(k)||"null");
    if(Number.isSafeInteger(previous?.serialNumber)&&previous.serialNumber>=n)return false;
    storage.setItem(k,JSON.stringify({serialNumber:n}));return true;
  }catch{return false;}
}
