import connectDB from "@/config/db";
import { inngest } from "@/config/inngest";
import Address from "@/models/Address";
import Product from "@/models/product";
import User from "@/models/user";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const { userId: clerkUserId } = await auth();
        const userId = clerkUserId || request.headers.get('x-user-id');

        if (!userId) {
            return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
        }
        
        let { address, items } = await request.json();

        if (!address || !items || items.length === 0) {
            return NextResponse.json({ success: false, message: "Invalid data" });
        }

        await connectDB();

        if (typeof address === 'string') {
            const addressDoc = await Address.findById(address).lean();
            if (!addressDoc) {
                return NextResponse.json({ success: false, message: "Address not found" }, { status: 404 });
            }
            address = addressDoc;
        }

        // Batch product calculation (Single query instead of sequential loop)
        const productIds = items.map(item => item.product);
        const products = await Product.find({ _id: { $in: productIds } }).lean();

        const productMap = new Map(products.map(p => [p._id.toString(), p.offerPrice]));
        const amount = items.reduce((acc, item) => {
            const offerPrice = productMap.get(item.product.toString()) || 0;
            return acc + offerPrice * item.quantity;
        }, 0);

        await inngest.send({
            name: 'order/created',
            data: {
                userId,
                address,
                items,
                amount: amount + Math.floor(amount * 0.02),
                date: Date.now()
            }
        });

        // Clear user cart atomically in 1 round-trip
        await User.findByIdAndUpdate(userId, { cartItems: {} });

        return NextResponse.json({ success: true, message: 'Order Placed' });

    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ success: false, message: error.message });
    }
}