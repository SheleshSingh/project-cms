import ProductModel from "@/model/product.model";
import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/cms-project")
import { NextRequest, NextResponse as res } from "next/server";


export const POST = async (req: NextRequest) => {
    try {
        const payload = await req.json()
        const product = await ProductModel.create(payload)
        return res.json(product)
    } catch (err: unknown) {
        if (err instanceof Error) {
            return res.json({ message: err.message })
        }
    }
}

export const GET = async (req: NextRequest) => {
    try {
        const products = await ProductModel.find().sort({ createdAt: -1 })
        return res.json(products)
    } catch (err: unknown) {
        if (err instanceof Error) {
            return res.json({ message: err.message })
        }
    }
}

