const orgRouter = require("express").Router();
const compController = require("../Controllers/companiesController");
const {userAuth} = require("../Middlewares/authentication")
const {isDeskWerkAdmin, isAdmin} = require("../Middlewares/validateUser")

orgRouter.get("/get-companies",userAuth,isDeskWerkAdmin,compController.getCompanies);
orgRouter.get("/get-company/:compId",userAuth,isDeskWerkAdmin,compController.getCompany);
orgRouter.get("/get-company/",userAuth,isAdmin,compController.getCompanyDetails);
orgRouter.post("/register-company",userAuth,isDeskWerkAdmin,compController.registerCompany);
orgRouter.post("/update-company/:compId",userAuth,isDeskWerkAdmin,compController.updateCompany);
orgRouter.get("/delete-company/:compId",userAuth,isDeskWerkAdmin,compController.deleteCompany);

module.exports = orgRouter;