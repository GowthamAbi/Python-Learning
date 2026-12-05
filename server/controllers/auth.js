import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
export async function authenticate(req,res){
  const {email,password}=req.body;
  if(typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||typeof password!=='string'||password.length<8||password.length>72) return res.status(400).json({error:'Valid email and password of 8–72 characters required'});
  const normalized=email.trim().toLowerCase();
  try {
    let user=await User.findOne({email:normalized});
    if(req.path==='/register'){
      if(user)return res.status(409).json({error:'Account already exists'});
      user=await User.create({email:normalized,passwordHash:await bcrypt.hash(password,12)});
    } else if(!user||!await bcrypt.compare(password,user.passwordHash)) return res.status(401).json({error:'Invalid credentials'});
    res.json({token:jwt.sign({sub:user.id},process.env.JWT_SECRET,{expiresIn:'7d'}),email:user.email});
  } catch(e){res.status(e.code===11000?409:500).json({error:'Unable to complete authentication'});}
}
