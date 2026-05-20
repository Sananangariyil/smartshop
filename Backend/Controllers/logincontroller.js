import logindata from "../Model/Loginmodel.js";
import bcrypt from 'bcrypt'
import shopdata from "../Model/Shopmodel.js";

export const createlogin=async(req,res)=>{
    // console.log(req.body);
    console.log(req.body.email,'kkk'); //backend seen

    try {
        const{email,password}=req.body  
        console.log(req.body,);
        
        const loginuser=await logindata.findOne({username:email}) 
        console.log(loginuser,"uuu");
        if(!loginuser){
          return res.status(400).json({message:'not found'})
        }

        const match = await bcrypt.compare(password, loginuser.password)
        console.log(match,'ghdgh');
        if(!match){
            return res.status(400).json({message:'incorrept password'})
        }
        // if(loginuser.role=='shop'){
        //     const shop= await shopdata.findOne({email:loginuser.username}).populate('commonkey')
        //     return res.status(200).json({message:"login successfully",shop})
        // }
       
        return res.status(200).json({message:"login successfully",loginuser})

    } catch (error) {
        console.log(error);
        return res.status(500).json({mesaage:"server error"})
    }
}