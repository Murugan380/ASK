const jwt=require("jsonwebtoken");
const Key="Vanakkamda mapula";
function validate(req,res,next){
    const head=req.headers['authorization'];
    if(!head)return res.status(401).json({message:"Token Missing"});
    const token=head.split(' ')[1];
    jwt.verify(token,Key,(err,decoded)=>{
        if(err)return res.json("Invaid Token")
        req.user=decoded
    next();
    })
}
module.exports=validate;