const express = require("express");
const router = express.Router();
const validateStudent = require("../middleware/validateStudent");
const Student = require("../models/student");

let students = [
  { id: 1, name: "Aarav Sharma", branch: "CSE", marks: 88 },
  { id: 2, name: "Diya Patel", branch: "IT", marks: 92 },
  { id: 3, name: "Rohan Mehta", branch: "CSE", marks: 75 }
];


router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/:id",(req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ success: false, message: "Not found" });
  }
  res.json({ success: true, data: student });
});

router.post("/", validateStudent, (req, res) => {
  const newStudent = { id: students.length + 1, ...req.body };
  students.push(newStudent);
  res.status(201).json({ success: true, data: newStudent });
});

router.put("/:id", validateStudent, (req, res) => {
  const studentIndex = students.findIndex(s => s.id === Number(req.params.id)); 

  if (studentIndex === -1) {
    return res.status(404).json({ success: false, message: "Not found" });
  }
  students[studentIndex] = { ...students[studentIndex], ...req.body };
  res.json({ success: true, data: students[studentIndex] });
});

router.delete("/:id", (req, res) => {
  const studentIndex = students.findIndex(s => s.id === Number(req.params.id));   

  if (studentIndex === -1) {
    return res.status(404).json({ success: false, message: "Not found" });
  }
  const deletedStudent = students.splice(studentIndex, 1);
  res.json({ success: true, data: deletedStudent[0] });
});

module.exports = router;