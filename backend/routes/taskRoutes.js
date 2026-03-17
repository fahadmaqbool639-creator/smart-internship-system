const express = require('express');
const router = express.Router();
const {
  createTask,
  getAllTasks,
  getCompanyTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

const companyAuthMiddleware = require('../middleware/companyAuthMiddleware');
const authMiddleware = require('../middleware/authMiddleware');

// Public Routes (Students can see)
router.get('/', authMiddleware, getAllTasks);
router.get('/:id', authMiddleware, getTaskById);

// Company Routes (Protected)
router.post('/', companyAuthMiddleware, createTask);
router.get('/company/mytasks', companyAuthMiddleware, getCompanyTasks);
router.put('/:id', companyAuthMiddleware, updateTask);
router.delete('/:id', companyAuthMiddleware, deleteTask);

module.exports = router;