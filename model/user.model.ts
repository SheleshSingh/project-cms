import { Schema, model, models } from "mongoose"
import bcrypt from "bcrypt"

interface UserInterface {
    fullname: string
    email: string
    password: string
}

const userSchema = new Schema<UserInterface>({
    fullname: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
}, { timestamps: true })


userSchema.pre("save", async function () {
    this.password = await bcrypt.hash(this.password, 12)
})

const UserModel = models.User || model("User", userSchema)

export default UserModel