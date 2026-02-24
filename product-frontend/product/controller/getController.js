import { ProductModel } from "../model/userModel.js"

export const getController=async (req, res)=>{
try{
const data=await ProductModel.find()
if(data){
    res.json({
        success:true,
        code:200,
        message:"Product Found",
        data: data,
        error:false
    })
}
else{
    res.json({
        success:false,
        code:404,
        message:"Product Not Found",
        data: "",
        error:true
    })
}
}catch(err){
    res.json({
            success: false,
            code: 500,
            message: "Internal server Error",
            data: "",
            error: true
        })
}
}