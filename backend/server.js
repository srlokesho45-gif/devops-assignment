const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB (Docker service name = database)
mongoose.connect('mongodb://database:27017/devops')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User schema
const User = mongoose.model('User', {
  username: String,
  password: String
});

// Signup
app.post('/signup', async (req, res) => {
  const { username, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({ username, password: hashed });
  await user.save();

  res.send("Signup Success ✅");
});

// Login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.send("User not found ❌");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.send("Wrong password ❌");

  const token = jwt.sign({ id: user._id }, "secret");

  res.json({ message: "Login Success ✅", token });
  const existing = await User.findOne({ username });
if(existing) return res.send("User already exists ❌");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});