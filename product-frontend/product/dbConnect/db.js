import mongoose from "mongoose";

export const dbConnect=async ()=>{
const conn= await mongoose.connect('mongodb://localhost:27017/fullStackProduct')
if(conn){
    console.log("Database connected");
    }
}