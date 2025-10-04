const mongoose=require("mongoose");
const userSchema=mongoose.Schema({
    name:{type:String,unique:true,required:true},
    email:{type:String,unique:true,required:true},
    password:{type:String,minlength:6,required:true}
})
const user=mongoose.model("user",userSchema);
module.exports={user,mongoose};