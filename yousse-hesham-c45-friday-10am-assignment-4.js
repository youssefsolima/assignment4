const express = require('express');
const fs = require("fs");
const USERS_FILE = "./users.json";
const app = express();
const port = 3000;

app.use(express.json());
//1
app.post('/user',(req,res)=>{
    const{name, email} = req.body;

    if (!name || !email) {
    return res.status(409).json({ message: "Name and email are required" });
  }
  const users = JSON.parse(fs.readFileSync(USERS_FILE,"utf-8"));
  const exist = users.find(user => user.email === email);

  if (exist) {
    return res.status(404).json({ message: "Email already exists" });
  }
  users.push(req.body);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
   res.status(201).json({ message: "User added successfully"});
});

//2
app.patch('/users/:id',(req,res)=>{
    const id = Number(req.params.id);
    const {name,age,email} = req.body;

    const users = JSON.parse(fs.readFileSync(USERS_FILE,"utf-8"));
    const userindex = users.findIndex(user => user.id === id);
    if (userindex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) users[userindex].name = name;
    if (age !== undefined) users[userindex].age = age;
    if (email !== undefined) users[userindex].email = email;

    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    res.status(201).json({message:"user updated successfuly"});
});

//3
app.delete('/user/:id', (req, res) => {
  const id = Number(req.params.id || req.body.id);

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
  const userIndex = users.findIndex(user => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  const deletedUser = users.splice(userIndex, 1)[0];
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

  res.json({message: "User deleted successfully"});
});

//4
app.get('/user/getByName',(req,res)=>{
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ message: "Name query is required" });
  }
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));

  const user = users.find((u) => u.name.toLowerCase() === name.toLowerCase());
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
});

//5
app.get('/users',(req,res) => {
   const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  res.status(200).json(users);
});

//6
app.get("/user/filter", (req, res) => {
  const { minAge } = req.query;

  if (!minAge) {
    return res.status(400).json({ message: "minAge query is required" });
  }
  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  const age = Number(minAge);
  const filteredUsers = users.filter((u) => u.age >= age);
  res.status(200).json(filteredUsers);
});

//7
app.get("/user/:id", (req, res) => {
  const { id } = req.params;
  const userId = Number(id);

  const users = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(user);
});

app.listen(port,()=>{
  console.log(`running`);
});

// 1. What is the Node.js Event Loop?
// It is the mechanism that allows Node.js to handle asynchronous operations without blocking execution.


// 2. What is Libuv and What Role Does It Play in Node.js?
// Libuv is a library that handles asynchronous I/O, timers, and the thread pool.


// 3. How Does Node.js Handle Asynchronous Operations Under the Hood?
// Heavy tasks are delegated to Libuv, and their callbacks are executed by the Event Loop when ready.


// 4. Difference Between Call Stack, Event Queue, and Event Loop?
// Call Stack: Executes current code
// Event Queue: Holds pending callbacks
// Event Loop: Moves callbacks to the stack


// 5. What is the Node.js Thread Pool and How to Set Its Size?
// It is a pool of worker threads for tasks like file system and crypto.
// Size is set using UV_THREADPOOL_SIZE.


// 6. How Does Node.js Handle Blocking and Non-Blocking Code?
// Non-blocking: Runs asynchronously without stopping execution
// Blocking: Stops the Event Loop until finished