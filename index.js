import express from 'express';
const PORT = 3000
import {connectDB} from './config/db.js'
import { Person } from './models/person.js';

const app = express()


await connectDB ()

app.use(express.json())
app.get('/',(req,res)=>{
    res.send('Hello express')
})
app.post("/person", async(req,res) =>{
  
  const { email,name,age} = req.body
  const newPerson = new Person({
    name,
    age,
    email
  });
  await newPerson.save()
  console.log(newPerson);
  res.send('Person data received')
  
})
app.put("/person", async(req,res) =>{
  const {email} =req.body
  
  const personData = await Person.findByIdAndUpdate(id,{age:'269'})

  console.log(personData);
  
  
  res.send('Person updated')
  
})

app.delete('/person:id',async(req,res)=>{
const {id} =req.params
await personalbar.findByIdAndDelete(id)
res.send('User Deleted')

})
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})