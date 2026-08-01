import connectDB from "@/config/db";
import Address from "@/models/Address";
import Order from "@/models/Order";
import Product from "@/models/product";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const { userId: clerkUserId } = await auth();
        const userId = clerkUserId || request.headers.get('x-user-id');

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }

        await connectDB();

        const orders = await Order.find({ userId }).populate('items.product').lean();

        return NextResponse.json({ success: true, orders });
        
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}