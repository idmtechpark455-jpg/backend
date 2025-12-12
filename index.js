let express = require("express")
let port = 2005;
let app = express()
let mongoose = require("mongoose")
let bcypt = require("bcrypt")
let body = require("body-parser")
let cors = require("cors")
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://idm:root@cluster0.lj3ph6g.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("mongoose connect")
})

let signup = mongoose.model("Signupss",{
    Name:String,
    Email:String,
    Password:String,
    Age:Number
})

app.post("/signup",async(req,res)=>{
    let {Name,Email,Password,Age} = req.body
    let data = new signup({Name,Email,Password,Age})
    await data.save()
    res.json({msg:"data saved",data})
})

app.listen(port,()=>{
    console.log("server running",port)
})