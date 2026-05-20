import mongoose, { Schema } from "mongoose";

const product=new Schema({
    productname:{type:String,required:true},
    productimg:{type:String,required:true},
    productdscrb:{type:String,required:true},
    productprice:{type:Number,required:true},
    productqnty:{type:Number,required:true},
    shopid:{type:Schema.Types.ObjectId,ref:"shopdata"},
    reviews: [
   {
      userid: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "usermodel"
      },

      rating: Number,

      review: String,

      createdAt: {
         type: Date,
         default: Date.now
      }
   }
]

})
const productdata=mongoose.model('Productmodel',product)
export default productdata;