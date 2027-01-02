import { Schema, model, models } from "mongoose"

interface ProductInterface {
    title: string
    price: number
    discount: number
    description: string
    category: string
    brand: string
    stock: number
}

const productSchema = new Schema<ProductInterface>({
    title: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    price: {
        type: Number,
        required: true,
    },
    discount: {
        type: Number,
        default: 10
    },
    description: {
        type: String,
        lowercase: true,
        trim: true
    },
    category: {
        type: String,
        lowercase: true,
        trim: true
    },
    brand: {
        type: String,
        lowercase: true,
        trim: true
    },
    stock: {
        type: Number,
        required: true,
    }
}, { timestamps: true })


const ProductModel = models.Product || model("Product", productSchema)

export default ProductModel