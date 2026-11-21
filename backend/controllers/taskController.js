const Task = require("../models/Task");

// Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Get all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateTask=async (req,res)=>{
    try{
        const task=await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
            
        );

        if(!task){
            return task.status (404).json({
                message:"Task not found"
            });
        }

        res.status(200).json({
            message:"Task updated successfully"
        });
    }
    catch(error){
        res.status(400).json({
            message: error.message
        });
    }
};

const deleteTask=async (req,res)=>{
    try{
        const task=await Task.findByIdAndDelete(
            req.params.id
        );

        if(!task){
            return task.status (404).json({
                message:"Task not found"
            });
        }

        res.status(200).json({
            message:"Task delete successfully"
        });
    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
};

module.exports = { 
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};