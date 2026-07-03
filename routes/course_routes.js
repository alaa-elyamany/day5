const coursecontrollers=require("../controllers/course_controllers");
const express=require("express");
const router=express.Router();

router.route("/").get(coursecontrollers.getallcourses)
.post(coursecontrollers.ctreatcourses);

router.route("/:id").get(coursecontrollers.getcourse)
.patch(coursecontrollers.updatecourse)
.delete(coursecontrollers.deletecourse);

module.exports=router;