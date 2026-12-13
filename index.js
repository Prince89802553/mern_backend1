const express =require("express")
const app=express()
const port=3000
require('dotenv').config()

const data=[
  {
    "id": 1,
    "name": "Rahul Sharma",
    "age": 21,
    "email": "rahul@gmail.com",
    "course": "MERN Stack",
    "marks": 85,
    "city": "Ahmedabad"
  },
  {
    "id": 2,
    "name": "Priya Patel",
    "age": 22,
    "email": "priya@gmail.com",
    "course": "Computer Science",
    "marks": 92,
    "city": "Surat"
  },
  {
    "id": 3,
    "name": "Amit Verma",
    "age": 20,
    "email": "amit@gmail.com",
    "course": "Information Technology",
    "marks": 78,
    "city": "Vadodara"
  },
  {
    "id": 4,
    "name": "Neha Shah",
    "age": 21,
    "email": "neha@gmail.com",
    "course": "Data Science",
    "marks": 88,
    "city": "Rajkot"
  },
  {
    "id": 5,
    "name": "Karan Mehta",
    "age": 23,
    "email": "karan@gmail.com",
    "course": "Artificial Intelligence",
    "marks": 95,
    "city": "Gandhinagar"
  }
];

app.get('/',(req,res)=>{
    res.send('hello world');
})

app.get('/home',(req,res)=>{
    res.send("welcome To home page")
})

app.get('/data1',(req,res)=>{
    res.json(data[0])
})

app.listen(process.env.PORT,()=>{
    console.log(`run at ${port}`)
})