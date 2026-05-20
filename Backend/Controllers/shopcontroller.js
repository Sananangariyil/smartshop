import logindata from "../Model/Loginmodel.js";
import shopdata from "../Model/Shopmodel.js";
import bcrypt from "bcrypt"

export const createshop=async(req,res)=>{
    console.log(req.body);
     // console.log(req.body.shopname,'shop');      
    const{shopname,owner,shoptype,phoneno,email,pass,address,pin,date}=req.body

    try {
        const existshop=await logindata.findOne({username:email})
        if (existshop){
            return res.status(400).json({message:'allready exist'})
        }
        else{
            const hashpassword=await bcrypt.hash(pass,10)
            const login=await logindata.create({
            username:email, password:hashpassword, role:'shop'
            })
            const shop=await shopdata.create({shopname,owner,shoptype,phoneno,email,address,pin,date,commonkey:login._id})
            return res.status(200).json({message:'shop registerd successfully'})
            
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:'server error'})
    }
}

export const mangeshop=async(req,res)=>{
    try {
        const resultdata=await shopdata.find()
        res.status(200).json({data:resultdata})
    
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
    } 
}

export const shopedit=async(req,res)=>{
    try {
        const id=req.params.id
        // console.log(id);
        const shop= await shopdata.findById(id)
        // console.log(shop);
        return res.status(200).json({shop})

    } catch (error) {
      return res.status(500).json({message:'server error'})  
    }
} 

export const updateshop=async(req,res)=>{
    const{shopname,owner,shoptype,phoneno,address,pin}=req.body
    const id=req.params.id
    console.log(req.body,'eee');
    
    try {
       const edit= await shopdata.findByIdAndUpdate(id,{
        shopname,owner,shoptype,phoneno,address,pin
       })
       console.log(edit,'pppppppp');

        res.status(200).json({message:'data updated'})

    }
     catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
    }
    }

export const deleteshop=async(req,res)=>{
    const id=req.params.id
try {
   const deletedata= await shopdata.findByIdAndDelete(id)
   console.log(deletedata,'ddeede');
   
    res.status(200).json({message:'data deleted'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}


//add product in each shop id base(id collect)
export const shopid=async(req,res)=>{
    const id=req.params.id
    // console.log(id,'logidd');
    
    try {
        const shopgetid=await shopdata.findOne({commonkey:req.params.id})
        // console.log(shopgetid,"shoppppppppp");
        res.status(200).json({data:shopgetid})

    } catch (error) {
        res.status(500).json({message:"server eroor"})
        
    }
}