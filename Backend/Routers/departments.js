const express = require("express");
const deptRouter = express.Router();
const {isAdmin} = require("../Middlewares/validateUser")
const {userAuth} = require("../Middlewares/authentication")
const departmentController = require("../Controllers/departmentController");

deptRouter.post("/register-dept", userAuth,isAdmin, departmentController.createDepartment);

deptRouter.get("/get-dept/:orgId", userAuth, departmentController.getDepartments);

deptRouter.put("/update-dept/:id",userAuth, isAdmin,departmentController.updateDepartment);

deptRouter.delete("/delete-dept/:id", userAuth,isAdmin, departmentController.deleteDepartment);

module.exports = deptRouter;