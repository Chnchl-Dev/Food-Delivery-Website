import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt' //for encrypting passwords
import validator from 'validator'
import mongoose from 'mongoose'


//login user
const loginUser = async(req,res) =>{
    const{ email,password } = req.body;
    try{
        const user = await userModel.findOne({email})
        if (!user) {
            return res.json({success:false,message:"User doesn't exists"}) 
        }
        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.json({success:false,message:"Invalid Credentials"})
        }
        const token = createToken(user._id)
        res.json({success:true,token})
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }

}
//taken userid and return as token
const createToken = (id) =>{
    return jwt.sign({id},process.env.JWT_SECRET)
}
//register user
const registerUser = async(req,res) => {
    const {name,password,email} = req.body;
    try {
       //checking - is user already exists
       const exists = await userModel.findOne({email});
       if(exists){
            return res.json({success:false,message:"User already exists"})
       } 

       //validating email format and strong password
       if(!validator.isEmail(email)){
        return res.json({success:false,message:"Please enter a valid email"})
       }
        
       if(password.length<8){
        return res.json({success:false,message:"Enter strong password & must have 8 characters"})
       }

       //encrypting password
       const salt = await bcrypt.genSalt(10)
       const hashedPassword = await bcrypt.hash(password,salt)

       // create new user account
       const newUser = new userModel({
        name:name,
        email:email,
        password:hashedPassword
       })

       const user = await newUser.save()
       //new user's token
       const token = createToken(user._id)
       res.json({success:true,token})

       console.log("saved user:",user);
       const allUsers=await userModel.find();
       console.log("all users:",allUsers);

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

export {loginUser,registerUser}