import mongoose from "mongoose";
import Todo from "../models/todo.models";

export const getTodos = async (req, res) => {
  try {
    const todo = await Todo.find();
    if (!todo) return res.status(404).json({ message: "todo not found!", todo });
    res.json({todo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addTodo = async (req, res) => {
  if (!req.body.title) return res.json({ message: "enter title" });
  try {
    const addTodo = await Todo.create({ title: req.body.title });
    res.status(201).json(addTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTodo = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.isValidObjectId(id)) return res.status(400).json("invalid id");
  try {
    const updateTodo = await Todo.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updateTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteTodo = async (req,res) => {
  const id = req.params.id;
  try {
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ message: "Todo Not found" });
    res.json({ message: "deleted todo", todo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
