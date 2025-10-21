const express = require('express');
const app = express();


app.use(express.json());
let notes = [];
let id =0;
app.get("/", (req, res) => { 
  res.send("welcome to the notes app");
});
app.post("/notes", (req, res) =>{
   const notesdata = req.body;
   notes.push(notesdata);
   id++;
   res.send("notes are successfully added");
   console.log(notes);
})

app.get("/notes:id", (req, res) =>{
   const notesid = req.params.id;
   const notesfound = notes.find(notes => notes.id ==notesid);
   res.send(notesfound);
});

app.listen(3000, () => {
  
  console.log('Server is running on http://localhost:3000');
});