import connectDb from "@/lib/db";
import user from "@/model/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";


//status code
//200-300 ----success
//create 201

//frontend error = 400-499

//backend error = 500

export async function POST(request:NextRequest){
    try{
        const {name,email,password} = await request.json();
        await connectDb();
        const existUser = await user.findOne({email});
        if(existUser){
            return NextResponse.json({message:"user already exist"},{status:400})
        }
        if(password.length<6){
            return NextResponse.json({message:"Password must be at least 6 characters"},{status:400})
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const User = await user.create({
            name,email,password:hashedPassword
        })

        return NextResponse.json(User,{status:201})
    }catch(error){
         return NextResponse.json({message:`register error ${error}`},{status:500})
    }
}

//signup 
//  |
// check exist user
//  |
//password check for 6 characters(optional)
//hash password using bcrypt.js
//user create