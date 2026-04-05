import authOptions from "@/lib/auth";
import connectDb from "@/lib/db";
import user from "@/model/user.model";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try{
        await connectDb()
        const session = await getServerSession(authOptions);
        if(!session || !session.user.email || !session.user.id){
            return NextResponse.json(
                {message:"user dose not have session"},
                {status:400}
            )
            
        }

        const User = await user.findById(session.user.id).select("-password")
        if(!User){
            return NextResponse.json(
                {message:"user not found"},
                {status:400}
            )
        }

        return NextResponse.json(
            User,
            {status:200}
        )
    }catch(error){
        return NextResponse.json(
            {message:`get user error ${error}`},
            {status:500}
        )
    }
}