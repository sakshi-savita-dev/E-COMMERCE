import { ProductModel } from "../model/userModel.js"
export const createController = async (req, res) => {
    try {
        const { productName, price, description, category } = req.body;
        const isExist = await ProductModel.findOne({ productName });
        let { productImage } = req.files;
        productImage.mv("./uploads/" + productImage?.name, (err) => {
            if (err) {
                return res.send("something went wrong")
            }
        })

        if (isExist) {
            res.json({
                success: false,
                code: 404,
                message: "Product already registered",
                data: isExist,
                error: true
            })
        }
        else {
            const data = new ProductModel({ productName, price, description, category, productImage:productImage.name })
            const result = await data.save()
            res.json({
                success: true,
                code: 200,
                message: "Product register successful",
                data: result,
                error: false
            })
        }

    } catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal server Error",
            data: "",
            error: true
        })
    }

}