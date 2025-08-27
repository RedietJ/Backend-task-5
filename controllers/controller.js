const userService = require('../data/user_service');
const taskService = require('../data/task_service');

exports.register = async (req, res) => {
  try {
    const user = await userService.registerUser(req.body);
    res.status(201).json({ message: 'User registered', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { token } = await userService.loginUser(req.body);
    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

exports.promote = async (req, res) => {
  try {
    const updated = await userService.promoteUser(req.params.id);
    res.json({ message: 'User promoted', user: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getTasks = async (req, res) => {
  const tasks = await taskService.getAllTasks();
  res.json(tasks);
};

exports.getTaskById = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

exports.createTask = async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.status(201).json(task);
};

exports.updateTask = async (req, res) => {
  const updated = await taskService.updateTask(req.params.id, req.body);
  res.json(updated);
};

exports.deleteTask = async (req, res) => {
  await taskService.deleteTask(req.params.id);
  res.status(204).send();
};

