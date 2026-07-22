const express = require("express");
const app = express();

app.use(express.json());

// In-memory database (empty)
let students = [];

// GET all students
app.get("/students", (req, res) => {
    res.json(students);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// POST - Add a student
app.post("/students", (req, res) => {
    const { id, name, age, course } = req.body;

    const newStudent = {
        id,
        name,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT - Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name || student.name;
    student.age = req.body.age || student.age;
    student.course = req.body.course || student.course;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// DELETE a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});


app.listen(8000, () => {
    console.log('server is running on port 8000');
});

