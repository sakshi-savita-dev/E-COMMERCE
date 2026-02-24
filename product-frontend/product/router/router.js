import express from "express"
import { registerController } from "../controller/registerController.js";
import { loginController } from "../controller/loginController.js";
import { createController } from "../controller/createController.js";
import { getController } from "../controller/getController.js";
import { deleteController } from "../controller/deleteController.js";
import { updateController } from "../controller/updateController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
const router=express.Router()

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/create",authMiddleware,createController)
router.get("/get",authMiddleware,getController)
router.delete("/delete/:_id",authMiddleware,deleteController)
router.put("/update/:_id",authMiddleware,updateController)

export default router;