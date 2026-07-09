const express = require("express");
const cors = require("cors");
const seq = require("./config/db");
const User = require("./models/User");
const Student = require("./config/Student");
const { Op } = require("sequelize");  

const app = express();

app.use(cors());
app.use(express.json());

seq.sync();

async function verifieerAuth(req, res, next) {
  const user = req.headers.username;
  const pass = req.headers.password;

  const userr = await User.findOne({
    where: {
      username: user,
      password: pass,
    },
  });

  if (userr) {
    req.user = userr;
    next();
  } else {
    res.json({ message: "username or password incorrect" });
  }
}

app.post("/Login", verifieerAuth, (req, res) => {
  res.send({
    username: req.user.username,
    password: req.user.password,
    role: req.user.role,
  });
});

// Get all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.findAll();
    res.send(students);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Save student
app.post("/saveStudent", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.send(student);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Delete student
app.delete("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    await Student.destroy({
      where: { id: id },
    });

    res.send({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Edit student
app.put("/students/:id", async (req, res) => {
  try {
    const id = req.params.id;

    await Student.update(req.body, {
      where: { id: id },
    });

    res.send({ message: "Student updated successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// Search student by CNE
app.get("/students/search", async (req, res) => {
  try {
    const cne = req.query.cne;

    if (!cne) {
      return res.status(400).json({ message: "CNE is required" });
    }

    const students = await Student.findAll({
      where: {
        CNE: {
          [Op.like]: `%${cne}%`,
        },
      },
    });

    res.json(students);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.listen(3000, () => {
  console.log("your app is running on http://localhost:3000");
});