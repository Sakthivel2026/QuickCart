import connectDB from "@/config/db";
import { auth } from "@clerk/nextjs/server";
import User from "@/models/user";
import { NextResponse } from "next/server";





export async function GET(request) {

    try {

        const authObj = await auth()
        let { userId } = authObj

        if (!userId) {
            userId = request.headers.get('x-user-id')
        }

        await connectDB()
        const user = await User.findById(userId)

        if (!user) {
            return NextResponse.json({ success: true, cartItems: {} })
        }

        const { cartItems } = user

        return NextResponse.json({ success: true, cartItems: cartItems || {} })

    } catch (error) {

        return NextResponse.json({ success: false, message: error.message })

    }
}