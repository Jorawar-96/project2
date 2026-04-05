import mongoose from "mongoose";

interface Iuser{
    _id?:mongoose.Types.ObjectId,
    name?:string,
    image?:string,
    email:string,
    password?:string,
    createdAt?:Date,
    updatedAt?:Date
}

const userSchema = new mongoose.Schema<Iuser>({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:false
    },
    image:{
        type:String,

    }
}, {
    timestamps: true
});

const user = mongoose.models.user || mongoose.model('user',userSchema);
export default user