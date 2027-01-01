import mongoose from "mongoose";
mongoose.connect("mongodb://localhost:27017/cms-project")

import UserModel from "@/model/user.model";
import { NextRequest, NextResponse as res } from "next/server";

export const POST = async (req: NextRequest) => {
    const data = await req.json()
    const user = await UserModel.create(data)
    return res.json(user)
}