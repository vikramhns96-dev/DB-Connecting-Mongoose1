require('dotenv').config();

const mongoose = require('mongoose');
const express = require('express');

const app =express();
app.use(express.json());

const MONGO_URI='mongodb://localhost:27017/studentProjectsDB';
const PORT = 3000;

mongoose.connect(MONGO_URI,{
  useNewUrlParser:true,
  useUnifiedTopology:true
})


.then(() => {
  console.log("Connected to MongoDB");
})

.catch((err) => {
  console.log(`Error connecting to MongoDB:${err}`);
})


app.listen(PORT, () =>{
  console.log(`Server Listening to port${port}`);
})