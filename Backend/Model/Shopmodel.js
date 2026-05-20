import mongoose, { Schema } from "mongoose";

const shop=new Schema({
    shopname:{type:String,required:true},
    owner:{type:String,required:true},
    shoptype:{type:String,required:true},
    phoneno:{type:Number,required:true},
    email:{type:String,required:true},
    address:{type:String,required:true},
    pin:{type:Number,required:true},
    date:{type:Date,required:true},
    commonkey:{type:Schema.Types.ObjectId,ref:'loginmodel'}
    
})
const shopdata=mongoose.model('shopmodel',shop)
export default shopdata;
