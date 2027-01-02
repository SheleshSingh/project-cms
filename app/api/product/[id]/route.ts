import ProductModel from "@/model/product.model";
import { ContextInterface } from "@/types";
import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/cms-project")
import { NextRequest, NextResponse as res } from "next/server";

export const DELETE = async (req: NextRequest, context: ContextInterface) => {
    try {
        const { id } = await context.params
        const productId = await ProductModel.findById({ _id: id })
        if (!productId)
            return res.json({ message: "Product not found" })
        await ProductModel.deleteOne({ _id: productId })
        return res.json({ message: "Product deleted successfully" })

    } catch (err: unknown) {
        if (err instanceof Error) {
            return res.json({ message: err.message })
        }
    }
}


export const PUT = async (req: NextRequest, context: ContextInterface) => {
    try {
        const { id } = await context.params
        const data = await req.json()
        const payload = {
            title: data.title,
            price: data.price,
            discount: data.discount,
            description: data.description,
            brand: data.brand,
            stock: data.stock,
            category: data.category
        }
        await ProductModel.updateOne({ _id: id }, { $set: payload })
        return res.json({ message: "Product updated successfully" })

    } catch (err: unknown) {
        if (err instanceof Error) {
            return res.json({ message: err.message })
        }
    }
}