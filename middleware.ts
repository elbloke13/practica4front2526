import { NextResponse } from "next/server";
import { NextRequest } from "next/server";



const middleware = (request: NextRequest) => {

    const token = request.cookies.get("token")?.value;
    const {pathname} = request.nextUrl;


    if(!token && pathname !== "/login"){
        return NextResponse.redirect(new URL("/login", request.url));
    }


    if(token && pathname === "/login"){
        return NextResponse.redirect(new URL("/", request.url));
    }


    return NextResponse.next();
}

export const config = {
    matcher: ["/", "/post/:path*", "/profile/:path*", "/login"],
};


export default middleware;