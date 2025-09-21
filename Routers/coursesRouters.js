let router = require("express").Router();
let { body } = require("express-validator");
let {
  addCourse,
  deleteCourse,
  getAllCourses,
  getCourse,
  updateCourse,
} = require("../controllers/coursesControlers");

router
  .route("/")
  .get(getAllCourses)
  .post(
    body("title")
      .notEmpty()
      .withMessage("the title is req")
      .isLength({ min: 2 })
      .withMessage("the length should be more than 2"),
    addCourse
    //? i  can put the middle ware in the array if i have more than one and want to validate them [mid 1 , mid 2]
  );
router
  .route("/:courseId")
  .get(getCourse)
  .patch(updateCourse)
  .delete(deleteCourse);
module.exports = router;
