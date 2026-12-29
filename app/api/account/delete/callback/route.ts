import {NextResponse} from "next/server";

/** The former Google reauthentication callback has been retired. */
export function GET(){return new NextResponse(null,{status:410,headers:{"Cache-Control":"no-store"}});}
