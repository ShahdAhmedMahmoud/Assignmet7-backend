import express from "express";
import { checkConnection } from "./DB/connectionDB.js";
import bookRouter from "./modules/books/book.controller.js";
import authorRouter from "./modules/authors/author.controller.js";
import logRouter from "./modules/logs/log.controller.js";

 const app=express();
    const PORT=3000;
const bootstrap=()=>{
    app.use(express.json());
   
    app.get("/",(req,res)=>{
        res.send("Hello from Express and ES6 Modules");
    });

    checkConnection();

    app.use("/books",bookRouter);
    app.use("/authors",authorRouter);
    app.use("/logs",logRouter);
    
   

    app.use("{/*demo}",(req,res,next)=>{
        res.status(404).json({message:"Route not found"});
    })
    app.listen(PORT,()=>{
        console.log(`Server is running on http://localhost:${PORT}`);
    });


}
export default bootstrap;