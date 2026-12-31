import express from "express"
import router from "./routes/index.js";
import dotenv from ".dotenv";

dotenv.config();
console.log(process.env);

const app=express();
// route mounting

app.use("/api", router);

app.listen(3048,()=>{
    console.log("server start ho gya hai");
})