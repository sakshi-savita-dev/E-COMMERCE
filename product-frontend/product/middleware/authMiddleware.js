import jwt from "jsonwebtoken"
export const authMiddleware = (req, res, next) => {
if(!req?.headers?.authorization){
            res.json({
                success: false,
                code: 404,
                message: "Token Invalid",
                data: "",
                error: true
            })

}
else{
   const rawToken= req?.headers?.authorization?.split(" ")
    const token=rawToken[1]
     jwt.verify(token,"jwt_secret",(err,decode)=>{
        if(err){
            res.json({
                success: false,
                code: 401,
                message: "Token Required",
                data: "",
                error: true
            })
        }
        else{
            req.user=decode;
            next();
        }
     })
}
}
