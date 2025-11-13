import { getCookieServer } from '@/lib/cookieServer';
import { NextRequest, NextResponse } from "next/server";

import { api } from '@/services/api';
export async function middleware(request: NextRequest, response: NextRequest) {

    const {pathname} = request.nextUrl;
    
    if(pathname.startsWith("/_next") || pathname === "/") {
        return NextResponse.next();
    }

    const token = await getCookieServer();
    //console.log("token", token);
    if(pathname.startsWith("/dashboard") ) {
        if(!token) {
            return NextResponse.redirect(new URL("/", request.url));
        }
        const isValidToken = await validateToken(token);
        if(!isValidToken) {
            return NextResponse.redirect(new URL("/", request.url));
        }
        return NextResponse.next();
       
    }

    console.log("Middleware");
    return NextResponse.next();
}



async function validateToken(token: string) {
    if(!token) return false;

    try {
        await api.get("/me",{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return true;
    } catch (error) {
        return false;
    }
}