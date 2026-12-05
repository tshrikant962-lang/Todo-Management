const express = require('express');

const app = express();

app.use(express.json());

const todoRoutes = require('./Routes/todoRoutes');

app.use('/api', todoRoutes);

const port = 5000;

app.listen(port, () => {
    console.log("Server Started");
});
