import mongoose, { Schema } from "mongoose";

const registerd=new Schema({
    username:{type:String,required:true},
    useremail:{type:String,required:true},
    userph:{type:Number,required:true},
    commonkey:{type:Schema.Types.ObjectId,ref:'loginmodel'}

})
const regdata=mongoose.model('useregmodel',registerd)
export default regdata;