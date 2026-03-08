const ticketRouter = require("express").Router();
const ticketController = require("../Controllers/ticketController");
const {userAuth} = require("../Middlewares/authentication")
const {isAdmin,isAgent} = require("../Middlewares/validateUser")

ticketRouter.get("/my-created-tickets",userAuth,ticketController.getMyCreatedTickets);
ticketRouter.get("/my-tickets/",userAuth,isAgent,ticketController.getMyTickets );
ticketRouter.get("/org-tickets/",userAuth,isAdmin,ticketController.getOrgTickets );
ticketRouter.post("/create-ticket",userAuth,ticketController.createTicket);
ticketRouter.patch("/start-ticket/:id",userAuth,isAgent,ticketController.startTicket);
ticketRouter.patch("/assign-resolver/:id",userAuth,isAgent,ticketController.assignResolverToTicket);
ticketRouter.patch("/resolve-ticket/:id",userAuth,isAgent,ticketController.resolveTicket);
ticketRouter.patch("/close-ticket/:id",userAuth,isAgent,ticketController.closeTicket);
ticketRouter.get("/activity/:ticketId",userAuth,ticketController.getTicketActivity );
ticketRouter.get("/search",userAuth, ticketController.searchTickets);

module.exports = ticketRouter;