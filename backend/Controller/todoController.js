const todos = require('../Model/todoModel');

// GET ALL TODOS
const getTodos = (req, res) => {
    res.send(todos);
};

// ADD TODO
const addTodo = (req, res) => {
    let data = req.body;
    todos.push(data);
    res.send("Todo Added Successfully");
};

// UPDATE TODO
const updateTodo = (req, res) => {
    let id = req.params.id;
    let data = todos.find((e) => e.id == id);

    if (data) {
        data.title = req.body.title;
        data.description = req.body.description;
        data.status = req.body.status;
        data.priority = req.body.priority;

        res.send("Todo Updated Successfully");
    } else {
        res.send("Todo Not Found");
    }
};

// DELETE TODO
const deleteTodo = (req, res) => {
    let id = req.params.id;
    let data = todos.findIndex((e) => e.id == id);

    if (data !== -1) {
        todos.splice(data, 1);
        res.send("Todo Deleted Successfully");
    } else {
        res.send("Todo Not Found");
    }
};

// UPDATE STATUS
const updateStatus = (req, res) => {
    let id = req.params.id;
    let data = todos.find((e) => e.id == id);

    if (data) {
        data.status = req.body.status;
        res.send("Status Updated Successfully");
    } else {
        res.send("Todo Not Found");
    }
};

// Filter Todo by status 
const filterTodo = (req, res) => {
    let data = todos.filter((e) => e.status == req.query.status);
    res.send(data);
};

module.exports = {getTodos, addTodo,updateTodo,deleteTodo,updateStatus,getPendingTodos,searchTodo};