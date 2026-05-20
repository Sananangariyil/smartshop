import logindata from "../Model/Loginmodel.js";
import bcrypt from "bcrypt"
import regdata from "../Model/Useregmodel.js";

export const createUser=async(req,res)=>{
    console.log(req.body);  

    const{username,useremail,userph,userpass}=req.body

    try {
        const existuser=await logindata.findOne({username:useremail})
        if (existuser){
            return res.status(400).json({message:'allready exist'})
        }
        else{
            const hashpassword=await bcrypt.hash(userpass,10)
            const login=await logindata.create({
                username:useremail, password:hashpassword, role:'user'
            })
            const registerd=await regdata.create({username,useremail,userph,commonkey:login._id})
            return res.status(200).json({message:'user registerd successfully'})
            
        }
    } 
    catch (error) {
        console.log(error);
        return res.status(500).json({message:'server error'})
    }
}

// admin seen users
export const mangeuser=async(req,res)=>{
    try {
        const resultdata=await regdata.find()
        res.status(200).json({data:resultdata})
    
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
    } 
}

//collect user id
export const getuserid=async(req,res)=>{
    const id=req.params.id
    try {
        const result=await regdata.findOne({commonkey:req.params.id})
        console.log(result,'rrrr');
        res.status(200).json({data:result})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
        
    }
}

export const edituser=async(req,res)=>{
    try {
        const id=req.params.id
        console.log(id);
        const user= await regdata.findById(id)
        console.log(user,'uss');
        return res.status(200).json({user})

    } 
    catch (error) {
        console.log(error);
        return res.status(500).json({message:'server error'})
        
    }
}


export const updateuser=async(req,res)=>{
const{username,userph}=req.body
const id=req.params.id
console.log(req.body,'eee');

try {
   const edit= await regdata.findByIdAndUpdate(id,{
    username,userph
   })
    res.status(200).json({message:'data updated'})
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
}


export const deleteuser=async(req,res)=>{
    const id=req.params.id
try {
   const deletedata= await regdata.findByIdAndDelete(id)
   console.log(deletedata,'ddeede');
   
    res.status(200).json({message:'data deleted'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}

}
