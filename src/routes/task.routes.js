const express = require("express");

const router = express.Router();

const {createTask,getAllTasks,updateTasks, deleteTask} = require('../controllers/task.controller');

router.post("/",createTask);
router.get("/",getAllTasks);
router.patch("/:id",updateTasks);
router.delete("/:id",deleteTask);

module.exports = router;