import express from "express"
import dotenv from 'dotenv';

dotenv.config();
const Port=process.env.PORT;

const app=express();
app.get('/',(req,res)=>{
    res.send("hello user");

})
app.get('/youtube',(req,res)=>{
    res.send('tark mehta ka ulta chsma');
})



app.listen(Port,()=>{
console.log(`server run on port ${Port}`)
})