import connectDB from "@/config/db"
import Address from "@/models/Address"
import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"

export async function GET(request){
    try{
        const { userId: clerkUserId } = await auth()
        const userId = clerkUserId || request.headers.get('x-user-id')
        await connectDB()
        const addresses = await Address.find({userId}).lean()
        return NextResponse.json({success:true,addresses});
        
    }catch(error){
        return NextResponse.json({success:false,message:error.message});
    }
}