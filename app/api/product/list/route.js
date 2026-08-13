import { NextResponse } from 'next/server'
import Product from '@/models/product'
import connectDB from '@/config/db'

export const revalidate = 60; // ISR: revalidate cached response every 60 seconds

export async function GET() {
    try {
        await connectDB();

        // Exclude the `ratings` array — it's only needed on the product detail page,
        // not for product cards. This reduces payload size significantly.
        const products = await Product.find({})
            .select('-ratings')
            .lean();

        return NextResponse.json(
            { success: true, products },
            {
                headers: {
                    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
                },
            }
        );
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message });
    }
}