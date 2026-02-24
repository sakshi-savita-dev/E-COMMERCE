import { ProductModel } from "../model/userModel.js"

export const updateController = async (req, res) => {
    try {
        const { _id } = req.params;
        const { productName, price, description, category } = req.body;

        let productImageName = "";

        if (req.files && req.files.productImage) {
            let { productImage } = req.files;
            productImage.mv("./uploads/" + productImage.name);
            productImageName = productImage.name;
        }

        const data = await ProductModel.updateOne(
            { _id },
            {
                $set: {productName, price, description, category,productImage: productImageName
                }
            }
        );

        if (data) {
            res.json({
                success: true,
                code: 200,
                message: "Data Updated Successfully",
                data: data,
                error: false
            });
        }

    } catch (err) {
        res.json({
            success: false,
            code: 500,
            message: err.message,
            data: "",
            error: true
        });
    }
};
