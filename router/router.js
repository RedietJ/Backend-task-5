const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');
const { authenticate, authorizeAdmin } = require('../middleware/auth_middleware');

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/promote/:id', authenticate, authorizeAdmin, controller.promote);

router.get('/tasks', authenticate, controller.getTasks);
router.get('/tasks/:id', authenticate, controller.getTaskById);

router.post('/tasks', authenticate, authorizeAdmin, controller.createTask);
router.put('/tasks/:id', authenticate, authorizeAdmin, controller.updateTask);
router.delete('/tasks/:id', authenticate, authorizeAdmin, controller.deleteTask);

module.exports = router;

