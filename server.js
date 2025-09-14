
// Simple Express backend
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let projects = [
  { id: 1, title: "AI Chatbot", desc: "Conversational AI with NLP integration" },
  { id: 2, title: "E‑Commerce Clone", desc: "Shopping cart, auth, payments" },
  { id: 3, title: "College ERP", desc: "Attendance, marks, timetable, fees" },
];

app.get("/", (req,res)=>{
  res.send("Harshdeep Backend Running ✅");
});

app.get("/projects", (req,res)=>{
  res.json(projects);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Backend running on ${PORT}`));
