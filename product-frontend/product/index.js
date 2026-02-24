import express from "express"
import { dbConnect } from "./dbConnect/db.js";
import router from "./router/router.js";
import expressFileUpload from "express-fileupload"
import cors from "cors"
const app=express();
dbConnect()
app.use(express.json())
app.use(cors())
app.use(`/file`,express.static("./uploads"));
app.use(expressFileUpload())
app.use("/api",router)


const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log("server is running");
    
})
