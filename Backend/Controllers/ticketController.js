const ticketService = require("../Services/ticketService")



module.exports.createTicket = async (req, res) => {
    try {
        // orgId req.user, createdBy req.user, title req.body, description req.body, deptId req.body , priority req.body 
        const payload = { orgId: req?.user?.orgId, createdBy: req?.user?.id, ...req.body };
        let response = await ticketService.createTicket(payload);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getMyCreatedTickets = async (req, res) => {
    try {
        const { id } = req?.user;
        let response = await ticketService.getMyCreatedTickets(id);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getMyTickets = async (req, res) => {
    try {
        // orgId req.user, createdBy req.user, title req.body, description req.body, deptId req.body , priority req.body 
        const userId = req.user.id;
        let response = await ticketService.getMyTickets(userId);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getOrgTickets = async (req, res) => {
    try {
        const orgId = req?.user?.orgId;
        let response = await ticketService.getOrgTickets(orgId);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.startTicket = async (req, res) => {
    try {
        const ticketId = req.params.id;
        const userId = req.user.id;
        let response = await ticketService.startTicket({ ticketId, userId });
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}


module.exports.assignResolverToTicket = async (req, res) => {
    try {
        const ticketId = req.params.id; // { ticketId, orgId, agentId }
        const agentId = req.user.id;
        const orgId = req.user.orgId;
        let response = await ticketService.assignResolverToTicket({ ticketId, orgId, agentId });
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.resolveTicket = async (req, res) => {
    try {
        const ticketId = req.params.id; // { ticketId, orgId, agentId }
        const resolverId = req.user.id;
        let response = await ticketService.resolveTicket({ ticketId, resolverId });
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.closeTicket = async (req, res) => {
    try {
        const ticketId = req.params.id; // { ticketId, orgId, agentId }
        const userId = req.user.id;
        let response = await ticketService.closeTicket({ ticketId, userId });
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getTicketActivity = async (req, res) => {
    try {
        const ticketId = req?.params?.ticketId;
        let response = await ticketService.getTicketActivity(ticketId);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.searchTickets = async (req, res) => {
    try {
        const { status, priority, department } = req.query;
        const orgId = req?.user?.orgId;
        let response = await ticketService.searchTickets({ status, priority, department, orgId });
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}
