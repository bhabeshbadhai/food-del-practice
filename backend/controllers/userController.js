import userModel from "../models/userModel.js";
import Jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import validator from "validator"
import { useTransition } from "react";

// login user
const loginUser= async (req, res)=>{
    const {email, password}= req.body
    try {
        const user= await userModel.findOne({email})
        if (!user) {
            return res.json({success:false, message:"user doesn't exist"})
        }
        const isMatch= await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json({success:false, message:"invalid credentials"})
        }
        const token= createToken(user._id)
        res.json({success:true, token})
    } catch (error) {
        console.log(error)
        res.json({success:false, message:"error"})
    }
}

const createToken= (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

export {loginUser}