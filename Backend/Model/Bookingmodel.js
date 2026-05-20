import mongoose from "mongoose";

const booking = new mongoose.Schema({
    userid: {type: mongoose.Schema.Types.ObjectId,ref: "useregmodel"},
    shopid: {type: mongoose.Schema.Types.ObjectId,ref: "shopmodel",},
    productid: {type: mongoose.Schema.Types.ObjectId,ref:"Productmodel",},
    qty: {type: Number,required: true},
    totalprice: {type: Number,required: true},
    phone: {type: String,required: true},
    address: {type: String,required: true},
    status: {type: String,default: "Pending"},
    delivary: {type: mongoose.Schema.Types.ObjectId,ref: "delivarymodel"}
});

const orderdata = mongoose.model("bookingmodel",booking);
export default orderdata;