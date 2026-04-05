import connectDb from "@/lib/db";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import uploadOnCloudinary from "@/lib/cloudinary";
import user from "@/model/user.model";
import authOptions from "@/lib/auth";

export async function POST(request:NextRequest){
    try{
        await connectDb();
        const session = await getServerSession(authOptions)
        if(!session || !session.user.email || !session.user.id){
            return NextResponse.json({
                message:"user dose not have session"
            },
            {
                
                status:400
            })
        
        }
        
        const formData = await request.formData();
        const name = formData.get("name") as string;
        const file = formData.get("file") as Blob | null;

        let imageUrl;

        if(file){
            imageUrl = await uploadOnCloudinary(file);
        }
        const User = await user.findByIdAndUpdate(session.user.id,{name,image:imageUrl},{new:true});

        if(!User){
            return NextResponse.json({
                message:"user dose not have session"
            },
            {
                status:400
            })
        }

        return NextResponse.json({
                User
            },
            {
                status:200
            })

    }catch(error){
return NextResponse.json({
                message:`Edit Error ${error} `
            },
            {
                status:500
            })
    }
}