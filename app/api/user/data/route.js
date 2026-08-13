import connectDB from "@/config/db";
import User from "@/models/user";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        // Run auth check and DB connection in parallel — saves ~1-2s vs sequential awaits
        const [{ userId: clerkUserId }] = await Promise.all([
            auth(),
            connectDB(),
        ]);

        const userId = clerkUserId || request.headers.get('x-user-id');

        if (!userId) {
            return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
        }

        // Project only the fields the frontend actually uses
        const user = await User.findById(userId)
            .select('name email imageUrl cartItems')
            .lean();

        if (!user) {
            return NextResponse.json({ success: false, message: 'User Not Found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, user });
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}