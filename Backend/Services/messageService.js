const {messageModel} = require("../DBConnection/Models/messageModel")


exports.sendMessage = async (payload) => {
    try {

        const { ticketId, message, sender } = payload;

        if (!ticketId || !message) {
            return {
                statusCode: 400,
                message: "missing message or ticketId",
                data: null
            }
        }

        const msg = await messageModel.create({
            ticket: ticketId,
            sender: sender,
            message
        });

        if (!msg || !msg?._id) {
            return {
                statusCode: 400,
                message: "Failed to send message",
                data: null
            }
        }

        return {
            statusCode: 201,
            message: "Message sent successfully.",
            data: null
        }
    } catch (error) {
        throw error
    }

};


exports.getMessages = async (ticketId) => {
    try {
        if (!ticketId) {
            return {
                statusCode: 400,
                message: "missing ticketId",
                data: null
            }
        }

        const messages = await messageModel.find({
            ticket: ticketId
        })
            .populate("sender", "name email")
            .sort({ createdAt: 1 });

        if (!messages || messages.length === 0) {
            return {
                statusCode: 404,
                message: "Messages Not Found",
                data: null
            }
        }

        return {
            statusCode: 200,
            message: "Message fetched successfully.",
            data: messages
        }
    } catch (error) {
        throw error
    }
};