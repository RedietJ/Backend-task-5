const Task = require('../models/task');
const getAllTasks = async () => {
  try {
    return await Task.find();
  } catch (err) {
    throw new Error('Failed to retrieve tasks');
  }
};


const getTaskById = async (id) => {
  try {
    return await Task.findById(id);
  } catch (err) {
    throw new Error('Invalid task ID');
  }
};

const createTask = async (data) => {
  try {
    const task = new Task(data);
    return await task.save();
  } catch (err) {
    throw new Error('Failed to create task');
  }
};

const updateTask = async (id, data) => {
  try {
    return await Task.findByIdAndUpdate(id, data, { new: true });
  } catch (err) {
    throw new Error('Failed to update task');
  }
};

const deleteTask = async (id) => {
  try {
    return await Task.findByIdAndDelete(id);
  } catch (err) {
    throw new Error('Failed to delete task');
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

