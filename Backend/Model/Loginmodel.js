import mongoose, { Schema } from "mongoose";

const login=new Schema({
    username:{type:String,required:true},
    password:{type:String,required:true},
    role:{type:String}

})
const logindata=mongoose.model('loginmodel',login)
export default logindata;
