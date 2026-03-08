const router = require("express").Router();
const userRouter =require("../Routers/users");
const orgRouter =require("../Routers/organisation");
const assignRouter =require("../Routers/assignAgentResolver");
const ticketRouter =require("../Routers/ticket");
const departmentRouter =require("../Routers/departments");
const messageRouter =require("../Routers/messages");


router.use("/users",userRouter);
router.use("/orgs",orgRouter);
router.use("/assign",assignRouter);
router.use("/ticket",ticketRouter);
router.use("/department",departmentRouter);
router.use("/message",messageRouter);

module.exports = router;