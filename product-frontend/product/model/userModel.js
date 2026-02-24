import mongoose from "mongoose";

const adminSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
export const AdminModel=new mongoose.model("/admins",adminSchema)

const productSchema=new mongoose.Schema({
productName:String,
price:String,
description:String,
category:String,
productImage:String

})
export const ProductModel=new mongoose.model("/products",productSchema)