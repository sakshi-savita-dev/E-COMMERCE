import { AdminModel } from "../model/userModel.js"
import bcrypt from "bcrypt"
export const registerController=async (req, res)=>{
try{
const {name, email, password}=req.body;
const isExist =await AdminModel.findOne({email});
if(isExist){
    res.json({
        success:false,
        code:404,
        message:"User already registered",
        data: isExist,
        error:true
    })
}
else{
   const hashPassword=await  bcrypt.hash(password,10)
    const data=new AdminModel({name, email, password:hashPassword})
    const result=await data.save()
    res.json({
        success:true,
        code:200,
        message:"User register successful",
        data: result,
        error:false
    })
}
}catch(err){
res.json({
        success:false,
        code:500,
        message:"Internal server Error",
        data: "",
        error:true
    })
}

}