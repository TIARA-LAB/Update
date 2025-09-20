import express from 'express'
const app = express();

let users =[
 {id:1,name:"Tiara",role:"admin"},
 {id:2,name:"fatimah",role:"user"}
];

app.use(express.json());

app.get("/",(req,res)=>{
  res.send("Learning RESTFul APIs")   
});
app.post("/users",(req,res)=>{
console.log(req.body);
    
});


app.listen(5000, () => console.log("Server running on http://localhost:5000"));