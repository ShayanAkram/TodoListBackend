import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
    description: {
        type: String,
        required: true
    },
    isComplete: {
        type: Boolean,
        default: false
    }
})

export const todoModel = mongoose.model('todos', todoSchema)