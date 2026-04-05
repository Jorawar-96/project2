import { connect } from "http2"
import { NextAuthOptions } from "next-auth"
import  CredentialsProvider  from "next-auth/providers/credentials"
import connectDb from "./db"
import User from "@/model/user.model"
import bcrypt from "bcryptjs"
import GoogleProvider from "next-auth/providers/google"
//sign in

//email password
//email check === user exist
//password check
//sign in
//user data

const authOptions:NextAuthOptions ={
    providers:[
        //login kese kroge
        CredentialsProvider({
            name:"credentials",
            credentials:{
                email:{label:'Email',type:'text'},
                password:{label:'password',type:'password'}
            },
            async authorize(credentials, req) {
                const email = credentials?.email
                const password = credentials?.password
                if(!email || !password){
                    throw new Error("email or password is not found")
                }
                await connectDb()
                const existUser = await User.findOne({email})
                if(!existUser){
                    throw new Error("User not found")
                }
                const isPasswordMatch = await bcrypt.compare(password,existUser.password)
                if (!isPasswordMatch){
                    throw new Error("Password is not match")
                }

                //ye authorize function ek object return mangta h isliye ye return kiya h 
                return {
                    id:existUser._id,
                    name:existUser.name,
                    email:existUser.email,
                    image:existUser.image
                }
            },
        }),

        GoogleProvider({
            clientId:process.env.GOOGLE_CLIENT_ID!,
            clientSecret:process.env.GOOGLE_CLIENT_SECRET!
        })
        
    ],
    callbacks:{
        async signIn({account, user}){
            if (account?.provider === "google") {
                await connectDb();
                let existUser = await User.findOne({ email: user?.email });
                if (!existUser) {
                    existUser = await User.create({
                        name: user?.name,
                        email: user?.email,
                    });
                }
                if (existUser && existUser._id) {
                    user.id = existUser._id.toString();
                } else {
                    throw new Error("Failed to retrieve user ID");
                }
            }
            return true;
        }, 


        async jwt({token,user}){
            if(user){
                token.id=user.id
                token.name=user.name
                token.email=user.email
                token.image=user.image
            }
            return token
        },

        //session 

        session({ session, token }) {
            if (session.user && token.id) {
                session.user.id = token.id as string;
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.image = token.image as string;
            } else {
                throw new Error("Session token is missing required fields");
            }
            return session;
        }
    },
    session:{
        strategy:'jwt',
        maxAge:30*24*60*60*1000
    },
    pages:{
        signIn:'/login',
        error:'/login'
    },
    secret:process.env.NEXT_AUTH_SECRET
}
export default authOptions


//sign in 
//token generate
//token ke ander user details daal di
//session ke ander user ki details daanlni h token se