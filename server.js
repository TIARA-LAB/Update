import express from 'express';
const app = express();
//Middleware
app.use(express.json());
//route
app.get("/",(req,res)=>{
    res.send("Learning RESTFul APIs")
})
app.listen(3000,()=>{
   console.log("server is running on http://localhost:3000")
});
