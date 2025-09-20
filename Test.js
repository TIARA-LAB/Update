import express from 'express'
const app = express();

app.use(express.json());

let users =[
 {id:1,name:"Tiara",role:"admin"},
 {id:2,name:"fatimah",role:"user"}
];

app.get("/",(req,res)=>{
  res.send("Learning RESTFul APIs")   
});
app.get("/users",(req,res)=>res.json(users));
app.get("/users/:id",(req,res)=>{
const user =users.find(u=>u.id === parseInt(req.params.id));
if(!user)return res.status(404).json({message:"user not found"});
res.json(user);
})

app.post("/users",(req,res)=>{
const newUser= {id:users.length + 1,name:req.body.name,role:req.body.role}
users.push(newUser)
res.status(201).json(newUser)
});

app.put("/users/:id",(req,res)=>{
const user = users.find(u=>u.id === parseInt(req.params.id));
if(!user) return res.status(404) .json({message:"user not found"});
user.name =req.body.name;
user.role =req.body.name;
res.json(user)
});

app.delete("/users/:id",(req,res)=>{
    users = users.filter(u=>u.id === parseInt(req.params.id));
    res.json({message:"user deleted"})
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));