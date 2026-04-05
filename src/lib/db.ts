//express js 
//step 1 : create a connect function
//step 2 : mongoose.connect("mongodb_url")

import { connect } from "mongoose";

const mongodburl = process.env.MONGODB_URL;
if(!mongodburl){
    throw new Error("Mongo DB url is not found")
}

let cached = global.mongoose

if(!cached){
    cached = global.mongoose = {conn:null,promise:null}
}

const connectDb = async ()=>{
    if(cached.conn){
        console.log("cached Database is connected")
        return cached.conn
    }
    if(!cached.promise){
        cached.promise =  connect(mongodburl).then((c)=>c.connection)
    }
    try{
        cached.conn = await cached.promise
                console.log("Database is connected")

    }catch(error){
        throw error
    }
    return cached.conn
}

export default connectDb