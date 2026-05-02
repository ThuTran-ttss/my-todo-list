import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import TodoModel from "./Models/Todo.js"

const app = express ();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test')
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB error:", err));

app.get('/get',(req,res) => {
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/add', async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { task } = req.body;

    const result = await TodoModel.create({
      task,
      done: false
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await TodoModel.findById(id);

    const updated = await TodoModel.findByIdAndUpdate(
      id,
      { done: !todo.done },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete('/delete/:id', async (req,res) => {
    try {
    const {id} = req.params;
    const results = await TodoModel.findByIdAndDelete(id);

    if (!results) {
        res.status(404).json({message: 'Task Not Found'});
    } else {
        res.status(200).json({message: 'Task Sucessfully Deleted'});
    }}
    catch (err) {
        res.status(500).json({message: err.message});
    }
})

app.listen(3000, () => 
    {console.log('Server is running on port 3000')}
);
