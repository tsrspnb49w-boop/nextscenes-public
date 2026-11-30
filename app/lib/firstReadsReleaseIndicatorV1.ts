export type FirstReadsRelease={serialNumber:number;authorizedAt:string};
type CookieJar={cookie:string};
export function isRecentFirstReadsRelease(r:FirstReadsRelease|null,now:number) {
  if(!r||!Number.isSafeInteger(r.serialNumber)||r.serialNumber<1)return false;
  const at=Date.parse(r.authorizedAt);
  return Number.isFinite(at)&&at<=now;
}
// Identical functional cookie format on the public website and application.
// Do not import old origin-local records: some were written automatically.
export function firstReadsCookieKey(id:string,hostname:string){
  const env=["nextscenes.org","www.nextscenes.org","app.nextscenes.org"].includes(hostname)?"p":
    ["public-staging.nextscenes.org","staging.nextscenes.org"].includes(hostname)?"s":"";
  return env&&/^[a-f0-9]{24}$/i.test(id)?"ns_fr_ack_v2_"+env+"_"+id.toLowerCase():"";
}
function acknowledgedNumber(id:string,hostname:string,jar:CookieJar){
  const key=firstReadsCookieKey(id,hostname);
  if(!key)return 0;
  try{
    const value=jar.cookie.split(";").map(part=>part.trim()).find(part=>part.startsWith(key+"="))?.slice(key.length+1);
    const number=Number(value);
    return /^\d+$/.test(value||"")&&Number.isSafeInteger(number)&&number>0?number:0;
  }catch{return 0;}
}
export function hasAcknowledgedRelease(id:string,n:number,jar:CookieJar,hostname:string){
  return Number.isSafeInteger(n)&&n>0&&acknowledgedNumber(id,hostname,jar)===n;
}
export function acknowledgeRelease(id:string,n:number,jar:CookieJar,hostname:string){
  const key=firstReadsCookieKey(id,hostname);
  if(!key||!Number.isSafeInteger(n)||n<1)return false;
  try{
    if(acknowledgedNumber(id,hostname,jar)>=n)return false;
    jar.cookie=key+"="+n+"; Domain=nextscenes.org; Path=/; Max-Age=31536000; Secure; SameSite=Lax";
    return hasAcknowledgedRelease(id,n,jar,hostname);
  }catch{return false;}
}

// Acknowledgement is limited to deliberate navigation to this exact public
// edition. Never match a private workspace, unrelated book or external host.
export function isFirstReadsReadingLink(candidate:string,approvedHref:string,storyId:string){
  if(!/^[a-f0-9]{24}$/i.test(storyId))return false;
  try{
    const link=new URL(candidate),approved=new URL(approvedHref);
    return link.protocol==="https:"&&link.origin===approved.origin&&
      link.pathname==="/reader-view"&&approved.pathname==="/reader-view"&&
      link.searchParams.get("storyId")===storyId&&approved.searchParams.get("storyId")===storyId&&
      link.searchParams.get("openBook")==="1"&&approved.searchParams.get("openBook")==="1";
  }catch{return false;}
}
