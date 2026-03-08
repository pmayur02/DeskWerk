const assignRouter = require("express").Router();
const assignController = require("../Controllers/assignController");
const {userAuth} = require("../Middlewares/authentication")
const {isAgent} = require("../Middlewares/validateUser")


assignRouter.post("/assign-agent",userAuth,assignController.assignAgent);
assignRouter.post("/assign-resolver-v1",userAuth,isAgent,assignController.assignResolver);

module.exports = assignRouter;