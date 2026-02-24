import { AdminModel } from "../model/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const loginController=async (req, res)=>{
try{
const {email, password}=req.body;
const data =await AdminModel.findOne({email});
if(data){
    const isMatch=await bcrypt.compare(password,data.password)
if(isMatch){
    const payload= {email:data.email}
   const token= jwt.sign(payload,"jwt_secret",{expiresIn:`24h`})
    res.json({
        success:true,
        code:200,
        message:"Admin Login Successfully",
        data: data,
        token,
        error:false
    })
}
else{
    res.json({
        success:false,
        code:401,
        message:"Invalid email or Password",
        data: "",
        error:true
    })
}
}
else{
    res.json({
        success:false,
        code:404,
        message:"Admin Not Found",
        data: "",
        error:true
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