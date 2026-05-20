import mongoose from "mongoose";
import express from "express";
import cors from 'cors';
import shoproute from './Routes/shoproute.js'
import useregroute from './Routes/useregroute.js'
import loginroute from './Routes/loginroute.js'
import productroute from './Routes/productroute.js'
import bookingroute from './Routes/bookingroute.js'
import delivaryroute from './Routes/delivaryroute.js'


mongoose.connect("mongodb://localhost:27017/Shopmodel")
.then(()=>{console.log("mongoDB connection successfully");
})  
.catch((error)=>{console.log("mongoDB connection error");
})
const server=express() 
server.use(express.json())

server.use(cors({origin:"http://localhost:5173"}))
server.use('/uploads',express.static('uploads'))

server.use('/shop',shoproute)
server.use('/user',useregroute)
server.use('/login',loginroute)
server.use('/users',useregroute)
server.use('/product',productroute)
server.use('/booking',bookingroute)
server.use('/delivery',delivaryroute)

server.listen(5000,()=>{console.log("port 5000"); 
})
