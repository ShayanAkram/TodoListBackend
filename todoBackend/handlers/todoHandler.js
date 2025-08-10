import { todoModel } from "../models/todoModel.js"

export const getAllTodos = async (req, res) => {
    try {
        const todos = await todoModel.find()

        res.status(200).json(todos)
    } catch (error) {
        res.status(404).json({"error": error})
    }
}

export const addTodo = async (req, res) => {
    try {
        const todo = new todoModel(req.body)

        await todo.save()

        res.status(201).json({"message": "todo added successfully"})
    } catch (error) {
        res.status(400).json({"error": error})
    }
}

export const getTodoById = async (req, res) => {
    try {
        const todo = await todoModel.findById(req.params.id)

        res.status(200).json(todo)
    } catch (error) {
        res.status(404).json({"error": error})
    }
}

export const removeTodoById = async (req, res) => {
    try {
        const todo = await todoModel.findByIdAndDelete(req.params.id)

        res.status(202).json(todo)
    } catch (error) {
        res.status(204).json({"error": error})
    }
}

export const setTodoCompletion = async (req, res) => {
    try {
        await todoModel.findByIdAndUpdate(req.params.id, {
            $set: { isComplete: true }
        })
        
        res.status(200).json({"message": "todo Complete"})
    } catch (error) {
        res.status(304).json({"error": error})
    }
}