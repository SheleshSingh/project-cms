import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/cms-project")
import UserModel from "@/model/user.model";
import bcrypt from "bcrypt"

import { NextRequest, NextResponse as res } from "next/server";

export const POST = async (req: NextRequest) => {
    const { email, password } = await req.json()
    const user = await UserModel.findOne({ email: email })
    if (!user)
        return res.json({ message: "Invalid User Or password" })

    const isMatched = await bcrypt.compare(password, user.password)
    if (!isMatched)
        return res.json({ message: "Invalid User Or Password" })
    return res.json(user)
}