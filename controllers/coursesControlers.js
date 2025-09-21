let { validationResult } = require("express-validator");

// In-memory array to store courses
let courses = require("../Data/data");
let nextId = courses.length + 1;

// Get all courses
let getAllCourses = (req, res) => {
  res.json(courses);
};

// Get a single course by ID
let getCourse = (req, res) => {
  let courseId = parseInt(req.params.courseId);
  let course = courses.find((c) => c.id === courseId);
  if (!course) {
    return res.status(404).json({ msg: "Can't find course" });
  }
  res.json(course);
};

// Add a new course
let addCourse = (req, res) => {
  let errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }
  let newCourse = { id: nextId++, ...req.body };
  courses.push(newCourse);
  res.json(newCourse);
};

// Update a course
let updateCourse = (req, res) => {
  let courseId = parseInt(req.params.courseId);
  let index = courses.findIndex((c) => c.id === courseId);
  if (index === -1) {
    return res.status(404).json({ msg: "Course not found" });
  }
  courses[index] = { ...courses[index], ...req.body };
  res.json(courses[index]);
};

// Delete a course
let deleteCourse = (req, res) => {
  let courseId = parseInt(req.params.courseId);
  let index = courses.findIndex((c) => c.id === courseId);
  if (index === -1) {
    return res.status(404).json({ msg: "Course not found" });
  }
  courses.splice(index, 1);
  res.json({ msg: "Deleted" });
};

module.exports = {
  getAllCourses,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse,
};
