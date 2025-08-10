import express from "express"
import { getAllTodos, addTodo, getTodoById, setTodoCompletion, removeTodoById } from "../handlers/todoHandler.js"

const router = express.Router()

router.post('/', addTodo)
router.get('/', getAllTodos)
router.get('/:id', getTodoById)
router.put('/:id', setTodoCompletion)
router.delete('/:id', removeTodoById)

export default router