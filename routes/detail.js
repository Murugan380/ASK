const express=require("express");
const{user}=require("../models/shema");
const validate=require('../middlewares/auth');
const route=express.Router();
route.get('/api/auth/profile',validate,async(req,res)=>{
    try{
        const email=req.user.email
        const result=await user.findOne({email:email});
        console.log(result);
        res.send(result);
    }
    catch(err){
        console.log(err);
        res.send("Some times wents wrong")
    }
})
module.exports=route