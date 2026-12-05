const express = require('express');
const router = express.Router();

const {
    getTodos, addTodo,updateTodo,deleteTodo,updateStatus,filterTodo,searchTodo} = require('../Controller/todoController');

// GET ALL TODOS
router.get('/todos', getTodos);

// ADD TODO
router.post('/todos', addTodo);

// UPDATE TODO
router.put('/todos/:id', updateTodo);

// DELETE TODO
router.delete('/todos/:id', deleteTodo);

// UPDATE STATUS
router.patch('/todos/:id/status', updateStatus);

// FILTER TODO BY STATUS
router.get('/todos/filter', filterTodo);

// SEARCH TODO
router.get('/todos/search', searchTodo);

module.exports = router;
