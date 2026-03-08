const messageService = require("../Services/messageService")

module.exports.sendMessage = async (req, res) => {
    try {
        const ticketId = req?.params?.ticketId;
        const message = req.body.message;
        const sender = req.user.id;
        let response = await messageService.sendMessage({ticketId, message,sender});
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


module.exports.getMessages = async (req, res) => {
    try {
        const ticketId = req?.params?.ticketId;
        let response = await messageService.getMessages(ticketId);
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