import connectDB from "@/config/db";
import Address from "@/models/Address";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request){
    try{
        const { userId: clerkUserId } = await auth();
        const userId = clerkUserId || request.headers.get('x-user-id');
        const { address } = await request.json()
        
        await connectDB()
        const newAddress = await Address.create({...address,userId})

        return NextResponse.json({success:true,message:"Address added successfully",newAddress })

    }catch(error){

        return NextResponse.json({ success: false, message: error.message });
        
    }

}




