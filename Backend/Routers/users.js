const userRouter = require("express").Router();
const userController = require("../Controllers/userController");
const {validateUsers,isAdmin} = require("../Middlewares/validateUser")
const {userAuth} = require("../Middlewares/authentication")



userRouter.get("/get-users",userAuth,isAdmin,userController.getAllUsers);
userRouter.get("/get-user/:userId",userAuth,isAdmin,userController.getUser);
userRouter.post("/invite-user/",userAuth,isAdmin,userController.inviteUser);
userRouter.post("/register-user/",validateUsers,userController.registerUser);
userRouter.post("/register-deskwerk-admin/",userController.registerDeskwerkAdmin);
userRouter.post("/login/",userController.login);
userRouter.post("/logout/",userAuth,userController.logout);
userRouter.post("/reset-password/",userController.resetPassword);
userRouter.post("/send-reset-password-token",userController.sendForgotPasswordToken);

module.exports = userRouter;