const express=require("express");
const{user,mongoose}=require("./models/shema");
const signroute=require("./routes/signin");
const logroute=require("./routes/login");
const detailroute=require("./routes/detail");
const cors=require("cors")
const app=express();
const PORT=3001;
app.use(cors());
app.use(express.json());
async function run(){
    try{
        await mongoose.connect("mongodb://localhost:27017/ASK")
        console.log("Mongo connected")
    }
    catch(err){
        console.log(err);
    }
}
run();
app.use(signroute);
app.use(logroute);
app.use(detailroute);
app.listen(PORT,()=>{
    console.log("Run in 3001");
});