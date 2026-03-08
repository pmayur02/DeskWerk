const { ticketModel } = require("../DBConnection/Models/ticketModel");
const { departmentModel } = require("../DBConnection/Models/departmentModel");
const { assignAgent, assignResolver } = require("../Services/assignService");
const { userModel } = require("../DBConnection/Models/userModel");
const { ticketActivityModel } = require("../DBConnection/Models/activityModel");
const { embedModel } = require("../DBConnection/Models/embedingModel");
const { generateSuggestions, generateEmbedding } = require("../Utilities/utils")
const cosineSimilarity = require("compute-cosine-similarity");

module.exports.createTicket = async (payload) => {
    try {

        const { orgId, createdBy, title, description, deptId, priority } = payload;
        // orgId req.user, createdBy req.user, title req.body, description req.body, deptId req.body , priority req.body 

        // 1️⃣ validate department
        const department = await departmentModel.findOne({
            _id: deptId,
            orgId: orgId,
            status: "active"
        });

        if (!department) {
            return {
                statusCode: 400,
                message: "Invalid department",
                data: null
            };
        }

        // 2️⃣ try assigning agent
        let assignedUser = await assignAgent({ deptId, orgId });
        let agentId = assignedUser?.data?.id;
        let assignedRole = "agent";

        // 3️⃣ fallback to resolver
        let resolverId = null;
        if (!assignedUser) {
            assignedUser = await assignResolver({ deptId, orgId });
            resolverId = assignedUser?.data?.id;
            assignedRole = "resolver";
        }

        // 4️⃣ create ticket
        const ticketPayload = {
            title,
            description,
            deptId: deptId,
            orgId: orgId,
            createdBy,
            assignedTo: assignedUser ? assignedUser?.data?._id : null,
            assignedRole: assignedUser ? assignedRole : null,
            status: assignedUser
                ? assignedRole === "agent"
                    ? "assigned_to_agent"
                    : "escalated_to_resolver"
                : "open"
        }

        const suggestions = await generateSuggestions(title, description);
        const embeddingPayload = `${title} ${description}`;
        const embedding = await generateEmbedding(embeddingPayload);

        if (priority) ticketPayload.priority = priority
        if (agentId) ticketPayload.agentId = agentId
        if (resolverId) ticketPayload.resolverId = resolverId

        const ticket = await ticketModel.create(ticketPayload);
        await embedModel.create({ title: title, description: description, ticketId: ticket?._id, suggestions: suggestions, embedding: embedding });

        const similarTickets = await findSimilarTickets(embedding);
        await logActivity({ ticketId: ticket._id, action: "ticket_created", performedBy: createdBy });
        return {
            statusCode: 201,
            message: "Ticket created successfully",
            data: { suggestions: similarTickets }
        };

    } catch (error) {
        throw error;
    }
};

module.exports.getMyCreatedTickets = async (userId) => {
    try {
        if (!userId) {
            return {
                statusCode: 400,
                message: "Missing user Id",
                data: null
            }
        }

        const tickets = await ticketModel.find({
            createdBy: userId
        }).sort({ createdAt: -1 });

        if (!tickets || tickets.length === 0) {
            return {
                statusCode: 404,
                message: "No Data Found.",
                data: null
            }
        }

        return {
            statusCode: 200,
            message: "Data Found Successfully.",
            data: tickets
        }

    } catch (error) {
        throw error;
    }
};


module.exports.getMyTickets = async (userId) => {
    try {

        if (!userId) {
            return {
                statusCode: 400,
                message: "Missing user Id",
                data: null
            }
        }

        const user = await userModel.findOne({ _id: userId });
        if (!user) {
            return {
                statusCode: 404,
                message: "No Data Found.",
                data: null
            }
        }


        const role = user?.role;

        let filter = {};

        if (role === "agent") {
            filter.agentId = userId;
        }

        if (role === "resolver") {
            filter.resolverId = userId;
        }

        const tickets = await ticketModel.find(filter).sort({ createdAt: -1 });
        if (!tickets) {
            return {
                statusCode: 404,
                message: "No Data Found.",
                data: null
            }
        }

        return {
            statusCode: 200,
            message: "Data Found Successfully.",
            data: tickets
        }

    } catch (error) {
        throw error;
    }
};

module.exports.getOrgTickets = async (orgId) => {
    try {

        if (!orgId) {
            return {
                statusCode: 400,
                message: "Missing user Id",
                data: null
            }
        }

        const tickets = await ticketModel.find({
            orgId: orgId
        }).sort({ createdAt: -1 });

        if (!tickets || tickets.length === 0) {
            return {
                statusCode: 404,
                message: "No Data Found.",
                data: null
            }
        }

        return {
            statusCode: 200,
            message: "Data Found Successfully.",
            data: tickets
        }

    } catch (error) {
        throw error;
    }
};


module.exports.startTicket = async (payload) => {
    try {
        const { ticketId, userId } = payload
        if (!ticketId || !userId) {
            return {
                statusCode: 400,
                message: "Missing ticketId or userId",
                data: null
            }
        }

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return {
                statusCode: 404,
                message: "No Data Found",
                data: null
            }
        }

        // Check assignment
        if (
            ticket?.agentId?.toString() !== userId.toString() &&
            ticket?.resolverId?.toString() !== userId.toString()
        )
            return {
                statusCode: 400,
                message: "You are not assigned to this ticket",
                data: null
            }

        ticket.status = "in-progress";

        await ticket.save();
        await logActivity({ ticketId, action: "ticket_started", performedBy: userId });

        return {
            statusCode: 200,
            message: "Ticket started",
            data: ticket
        }

    } catch (error) {
        throw error;
    }
};



module.exports.assignResolverToTicket = async (payload) => {
    try {

        const { ticketId, orgId, agentId } = payload;

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return {
                statusCode: 404,
                message: "Ticket not found",
                data: null
            }
        }

        // ensure agent owns the ticket
        if (ticket?.assignedTo?.toString() !== agentId?.toString()) {
            return {
                statusCode: 400,
                message: "You are not assigned to this ticket",
                data: null
            }
        }

        // find least busy resolver
        const resolver = await assignResolver({ deptId: ticket.deptId, orgId });

        if (!resolver) {
            return {
                statusCode: 404,
                message: "No resolver available",
                data: null
            }
        }

        // update ticket
        ticket.resolverId = resolver?.data?._id;
        ticket.status = "escalated_to_resolver";

        await ticket.save();
        await logActivity({ ticketId, action: "ticket_escalated_to_resolver", performedBy: agentId, metadata: { resolverId: ticket?.resolverId } });

        return {
            statusCode: 200,
            message: "Ticket escalated to resolver",
            data: ticket
        }

    } catch (error) {
        throw error;
    }
};

module.exports.resolveTicket = async (payload) => {
    try {

        const { ticketId, resolverId } = payload; // here resolver can be agent or resolver both. (Both can resolve tickets)

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return {
                statusCode: 404,
                message: "Ticket not found",
                data: null
            }
        }

        const isAgent = ticket.assignedTo?.toString() === resolverId.toString();
        const isResolver = ticket.resolverId?.toString() === resolverId.toString();
        if (!isAgent && !isResolver) {
            return {
                statusCode: 403,
                message: "You are not assigned to resolve this ticket",
                data: null
            };
        }

        // update ticket status
        ticket.status = "resolved";
        ticket.resolvedBy = resolverId;
        ticket.resolvedAt = new Date();

        await ticket.save();

        // decrease resolver task count
        await userModel.findByIdAndUpdate(
            resolverId,
            { $inc: { pendingTicketsCount: -1 } }
        );

        await logActivity({ ticketId, action: "ticket_resolved", performedBy: resolverId });

        return {
            statusCode: 200,
            message: "Ticket resolved successfully",
            data: ticket
        }

    } catch (error) {
        throw error
    }
};

module.exports.closeTicket = async (payload) => {
    try {

        const { ticketId, userId } = payload;

        const ticket = await ticketModel.findById(ticketId);

        if (!ticket) {
            return {
                statusCode: 404,
                message: "Ticket not found",
                data: null
            }
        }

        if (ticket?.createdBy?.toString() !== userId?.toString()) {
            return {
                statusCode: 400,
                message: "Only creator can close the ticket",
                data: null
            }
        }

        ticket.status = "closed";
        ticket.closedAt = new Date();

        await ticket.save();
        await logActivity({ ticketId, action: "ticket_closed", performedBy: userId });

        return {
            statusCode: 200,
            message: "Ticket closed",
            data: null
        }

    } catch (error) {
        throw error;
    }
};

async function logActivity({ ticketId, action, performedBy, metadata = {} }) {

    return await ticketActivityModel.create({ ticketId, action, performedBy, metadata });

};


module.exports.getTicketActivity = async (ticketId) => {

    return await ticketActivityModel
        .find({ ticketId })
        .populate("performedBy", "name role")
        .sort({ createdAt: 1 });
};


exports.searchTickets = async (payload) => {

    const { status, priority, department, orgId } = payload;

    let filter = {
        orgId: orgId
    };

    if (status) filter.status = status;

    if (priority) filter.priority = priority;

    if (department) filter.department = department;

    const tickets = await ticketModel.find(filter)
        .populate("createdBy", "name")
        .populate("resolverId", "name")
        .populate("deptId", "deptName");

    if (!tickets || tickets.length === 0) {
        return {
            statusCode: 404,
            message: "Ticket not found",
            data: null
        }
    }

    return {
        statusCode: 200,
        message: "Ticket Fetched.",
        data: tickets
    }
};

async function findSimilarTickets(queryEmbedding) {

    const tickets = await embedModel.find({ embedding: { $exists: true } });

    if (!tickets || tickets.length === 0) {
        return [];
    }

    const threshold = 0.90;

    const results = tickets
        .map(ticket => {
            const score = cosineSimilarity(queryEmbedding, ticket.embedding);
            return { ticket, score };
        }).filter(x => x.score >= threshold)   // only keep similar ones
          .sort((a, b) => b.score - a.score);  // highest similarity first

    return results
        .flatMap(x => x?.ticket?.suggestions?.[0]?.suggestions?.map(y => y?.description) || []).slice(0, 3);
}