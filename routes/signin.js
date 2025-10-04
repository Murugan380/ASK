const express=require("express");
    const bcrypt=require("bcrypt");
const{user}=require("../models/shema");
const uservali=require("../middlewares/validatedata")
const route=express.Router();
route.post("/api/auth/register",async(req,res)=>{
    delete req.body.conpassword;
    const {error}=uservali.validate(req.body);
    if(error){
        console.log(error.details[0].message);
        res.status(400).json({error:error.details[0].message});
    }
    else{
    try{
        const detail={...req.body};
        const already=await user.find({$or:[{name:detail.name},{email:detail.email}]});
        if(already.length>0){
            res.send("Already exits")
        }
        else{
            const hash=await bcrypt.hash(detail.password,10);
        const d={...req.body,password:hash}
        const result=await user.insertOne(d);
        console.log("Result",result);
        res.send("successful")
        }
    }
    catch(err){
        console.log("Mongodb error",err);
    }
}
})
module.exports=route;