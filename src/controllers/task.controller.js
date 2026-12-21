const Task = require("../models/task.model");

const createTask = async(req,res)=>{
    try{
        const {title,description,status,priority} = req.body;

        const tasks = await Task.create({
            title,
            description,
            status,
            priority
        });

        res.status(200).json({
            message:"Task created Successfully",
            data:tasks
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const getAllTasks = async(req,res)=>{
    try{
        const get_tasks = await Task.find();

        res.status(200).json({
            success:true,
            data:get_tasks
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};


const updateTasks = async(req,res)=>{

    try{

        const update_task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body
        )

        if(!update_task){
            return res.status(404).json({
                message:"Task not Found"
            });
        }

        res.status(200).json({
            message:"Task updated Succesfully",
            data:update_task
        });
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    
};

const deleteTask = async(req,res)=>{

    try{

        const deleteTask = await Task.findByIdAndDelete(
        req.params.id,
        req.body
        );

        if(!deleteTask){
            return res.status(400).json({
                message:"Task not found"
            });
        }

        res.status(200).json({
            messaage:"task deleted successfully"
        });
        
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    
};



module.exports = {createTask,getAllTasks,updateTasks,deleteTask};