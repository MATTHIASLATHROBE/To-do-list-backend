require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();


const connectDB = require('./src/Config/connectdb');
const userRouter = require('./src/Routers/User');
const taskRouter = require('./src/Routers/Tasks');

// Middleware to parse JSON and URL-encoded data

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Middleware from Routers
app.use('/api/user', userRouter);
app.use('/api/task', taskRouter);

app.get('/', (req, res) => {
    res.send('Welcome to Todo list API Project');
})

connectDB(app);

