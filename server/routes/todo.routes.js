import express from "express"
import { addTodo, deleteTodo, getTodos, updateTodo } from "../controller/todo.controller";

const router = express.Router();

router.get("/",getTodos)
router.post("/",addTodo)
router.put("/:id",updateTodo)
router.delete("/:id",deleteTodo)


export default router