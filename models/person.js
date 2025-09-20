import mongoose from "mongoose";

const personSchema =new mongoose.Schema({
    name:{type:String,required:true},
    age:{type:Number,required:true},
    email:{type:Number,required:true,unique:true}  ,
})

 export const Person = mongoose.model("Person",personSchema)