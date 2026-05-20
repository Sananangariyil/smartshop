import mongoose, { Schema } from "mongoose";

const registerd=new Schema({
    delname:{type:String,required:true},
    email:{type:String,required:true},
    phone:{type:Number,required:true},
    address:{type:String,required:true},
    vehicle:{type:String,required:true},
    shopid:{type:Schema.Types.ObjectId,ref:"shopdata"},
    commonkey:{type:Schema.Types.ObjectId,ref:'loginmodel'}

})
const delivarydata=mongoose.model('delivarymodel',registerd)
export default delivarydata;