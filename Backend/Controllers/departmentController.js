const deptService = require("../Services/deptService")

module.exports.createDepartment = async (req, res) => {
    try {

        const payload = { ...req.body, adminId: req?.user?.id, orgId: req?.user?.orgId };
        const response = await deptService.createDepartment(payload);
        return res.status(response.statusCode).json(response);;
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getDepartments = async (req, res) => {
    try {

        const { orgId } = req.params;
        const response = await deptService.getDepartments(orgId);
        return res.status(response.statusCode).json(response);;
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}
module.exports.updateDepartment = async (req, res) => {
    try {

        const response = await deptService.updateDepartment(req);
        return res.status(response.statusCode).json(response);;
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}
module.exports.deleteDepartment = async (req, res) => {
    try {

        const { id } = req.params;
        const response = await deptService.deleteDepartment(id);
        return res.status(response.statusCode).json(response);;
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}