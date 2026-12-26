import express from "express"

const app=express()

app.get("/",(req,res)=>{
    res.send("Hello World")
})

app.listen(5000,(req,res)=>{
    console.log("Running on PORT:5000");
})