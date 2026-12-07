const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser=async(req,res)=>{
    try{
        const {name,email,password}=req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message:"Please provide all fields"
            });
        }

        const existingUser=await User.findOne({email});

        if(existingUser){
            return res.status(409).json({
                message:"User already exists"
            });
        }

        const hashedPassword= await bcrypt.hash(password,10);

        const user =await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({
            message:"User registered successfully",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const loginUser=async (req,res)=>{
    try{
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({
                message:"Please provide email and password"
            });
        }

        const user=await User.findOne({email});

        if(!user){
            return res.status(401).json({
                message :"Invalid email or password"
            });
        }
        
        const isMatch=await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }

        //generate JWT Token
        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        res.status(200).json({
            message:"Login Successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const getProfile=async (req,res)=>{
    try{
        const user=await User.findById(req.user._id)
            .select("-password");

        if(!user){
            return res.status(404).json({
                message:"user not found"
            });
        }

        res.status(200).json({
            user
        });
    }catch{
        res.status(800).json({
                message:error.message
        });
    }
}


const updateProfile=async (req,res)=>{
    try{
        const {name,email}=req.body;

        const updates={};

        if(name!==undefined){
            const trimmedName=name.trim();

            if(!trimmedName){
                return res.status(400).json({
                    message:"Name cannot be empty"
                });
            }

            updates.name=trimmedName;
        }

        if(email!==undefined){
            const trimmedEmail=email.trim().toLowerCase();

            if(!trimmedEmail){
                return res.status(400).json({
                    message:"Email cannot be empty"
                });
            }
            updates.email=trimmedEmail;
        }

        if(Object.keys(updates).length===0){
            return res.status(400).json({
                message:"No profile updates provided"
            });
        }
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        Object.assign(user, updates);

        await user.save();

        const updatedUser = await User.findById(user._id)
            .select("-password");

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });

    }catch(error){
        if(error.code===11000){
            return res.status.json({
                message:"This email is already registered"
            });
        }

        res.status(500).json({
            message:error.message
        });
    }
};


const changePassword=async (req,res)=>{
    try{
        const {currentPassword,newPassword}=req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Please provide both passwords"
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                message: "New password must be atleast 6 characters"
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                message: "New password must be different"
            });
        }

        const user =await User.findById(req.user._id);

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Current password. is incorrect"
            });
        }

        user.password=await bcrypt.hash(newPassword,10);    
        await user.save();

        res.status(200).json({
            message: "Password changed successfully"
        });
    }catch(error){
        res.status(500).json ({
            message:error.message
        });
    }
}

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    changePassword,
};