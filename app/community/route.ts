import {NextRequest,NextResponse} from "next/server";
export const dynamic="force-dynamic";

// Fixed environment-owned destination; never trust Host headers or redirect URLs.
function communityAppOrigin(){
  const id=String(process.env.RENDER_SERVICE_ID||"");
  const name=String(process.env.RENDER_SERVICE_NAME||"");
  if(id==="srv-dbi96qjbc2fs73af0i80"||name==="nextscenes-public-staging")return "https://staging.nextscenes.org";
  if(id==="srv-d62fm2onputs73b2dr7g"||name==="nextscenes-public")return "https://app.nextscenes.org";
  return "";
}
export function GET(request:NextRequest){
  const origin=communityAppOrigin();
  if(!origin)return NextResponse.json({ok:false,message:"Community unavailable."},{status:503,headers:{"Cache-Control":"no-store"}});
  const lang=request.nextUrl.searchParams.get("lang")==="fr"?"fr":"en";
  const response=NextResponse.redirect(origin+"/community-conversations?tab=storyline&lang="+lang,307);
  response.headers.set("Cache-Control","no-store");
  return response;
}
