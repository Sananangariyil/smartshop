import delivarydata from "../Model/Delivarymodel.js";
import logindata from "../Model/Loginmodel.js";
import bcrypt from "bcrypt"


export const createdelivary=async(req,res)=>{
    console.log(req.body,'dellll');
     
    const{delname,email,phone,address,vehicle,password,shopid}=req.body

    try {
        const existdelivary=await logindata.findOne({username:email})
        if (existdelivary){
            return res.status(400).json({message:'allready exist'})
        }
        else{
            const hashpassword=await bcrypt.hash(password,10)
            const login=await logindata.create({
            username:email, password:hashpassword, role:'delivary'
            })
            const delivary=await delivarydata.create({delname,email,phone,address,vehicle,shopid,commonkey:login._id})
            return res.status(200).json({message:'delivary registerd successfully'})
            
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:'server error'})
    }
}

export const viewalldelivary = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id,'idd');
        
        const deliveries = await delivarydata.find({shopid: id});
        console.log(deliveries,'delvryyy');
        
        return res.status(200).json(deliveries);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

//collect delivary id
export const delivaryid=async(req,res)=>{
    const id=req.params.id

    try {
        const delivaryid=await delivarydata.findOne({commonkey:req.params.id})
        // console.log(delivaryid,'dlvridddget');
        res.status(200).json({data:delivaryid})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
        
        
    }
}