import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";


//default: use default the route handler will not allow
export  async function POST(req: NextRequest) {
    const data = await req.json();
    console.log(`Data: `,data)
    const response = await fetch(`${process.env.DUMMY_BASE_URL}/auth/login`,{
        //Method, body, header
        method: 'POST',
        body: JSON.stringify(req),
        headers: {'Content-Type': 'application/json'},
        credentials: 'include'
    });

    const userData = await response.json();
    console.log(`===> userData in server: `, userData)

    const cookie = cookies();

    (await cookie).set("dummy-refresh-token",userData.refreshToken,{
        httpOnly: true
    })

    return NextResponse.json(userData);
}
