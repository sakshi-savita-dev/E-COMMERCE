import { ProductModel } from "../model/userModel.js"

export const deleteController=async (req, res)=>{
try{
    const {_id}=req.params;
const data=await ProductModel.deleteOne({_id})
if(data){
    res.json({
        success:true,
        code:200,
        message:"Product Deleted Successfully",
        data: data,
        error:false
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