const express=require("express");
const bcrypt=require("bcrypt");
const{user}=require("../models/shema");
const jwt=require("jsonwebtoken");
const route=express.Router();
const Key="Vanakkamda mapula";
route.post("/api/auth/login",async(req,res)=>{
    try{
        const result=await user.findOne({email:req.body.email});
        if(result!=null){
            const match =await bcrypt.compare(req.body.password,result.password)
            if(match){
                const token=jwt.sign({email:result.email,name:result.name},Key,{expiresIn:"7d"});
                res.send({message:"success",token:token})
            }
            else{
                res.send({message:"Invalid password"});
            }
        }
        else{
            console.log(result);
            res.send({message:"Invalid User"});
        }

    }
    catch(err){
        console.log(err);
    }
})
module.exports=route;