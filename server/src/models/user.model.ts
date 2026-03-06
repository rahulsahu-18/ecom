import mongoose from "mongoose";
import { IUser } from "../types";

const userSchema = new mongoose.Schema<IUser>({
    name:{required:true,type:String},
    email:{required:true,type:String},
    password:{type:String},
    cart:[]
})

const userModel = mongoose.model("user",userSchema);
export default userModel;