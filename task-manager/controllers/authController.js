const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const token = id => jwt.sign({id}, process.env.JWT_SECRET,{expiresIn:"7d"});

exports.registerUser = async(req,res)=>{
  const {name,email,password}=req.body;
  const exists = await User.findOne({email});
  if(exists) return res.status(400).json({msg:"User exists"});
  const hash = await bcrypt.hash(password,10);
  const user = await User.create({name,email,password:hash});
  res.json({id:user._id, token:token(user._id)});
};

exports.loginUser = async(req,res)=>{
  const {email,password}=req.body;
  const user = await User.findOne({email});
  if(user && await bcrypt.compare(password,user.password)){
    res.json({id:user._id, token:token(user._id)});
  }else{
    res.status(401).json({msg:"Invalid creds"});
  }
};