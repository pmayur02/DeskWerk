const assignService = require("../Services/assignService");


module.exports.assignAgent = async (req, res) => {
    try {
        const payload = { orgId: req?.user?.orgId, deptId: req?.body?.deptId }
        const response = await assignService.assignAgent(payload);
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

module.exports.assignResolver = async (req, res) => {
    try {
        const payload = { orgId: req?.user?.orgId, deptId: req?.user?.agentDetail?.deptId }
        const response = await assignService.assignResolver(payload);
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