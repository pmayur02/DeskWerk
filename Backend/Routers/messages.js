const messageRouter = require("express").Router();
const messageController = require("../Controllers/messageController");
const {userAuth} = require("../Middlewares/authentication")

messageRouter.post("/send-msg/:ticketId", userAuth, messageController.sendMessage);
messageRouter.get("/fetch-msg/:ticketId", userAuth, messageController.getMessages);

module.exports = messageRouter;