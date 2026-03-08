const companyService = require("../Services/organisationService");


module.exports.getCompanies = async (req, res) => {
    try {

        const response = await companyService.getCompanies(req);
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

module.exports.getCompany = async (req, res) => {
    try {

        const compId = req.params.compId;
        const response = await companyService.getCompany(compId);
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
module.exports.getCompanyDetails = async (req, res) => {
    try {

        const adminId = req?.user?.id;
        const response = await companyService.getCompanyDetails(adminId);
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

module.exports.registerCompany = async (req, res) => {
    try {

        const payload = { ...req.body, adminId: req?.user?.id };
        const response = await companyService.registerCompany(payload);

        res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.updateCompany = async (req, res) => {
    try {

        const payload = { ...req.body, compId: req.params.compId };
        const response = await companyService.updateCompany(payload);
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

module.exports.deleteCompany = async (req, res) => {
    try {

        const compId = req.params.compId;
        const response = await companyService.deleteCompany(compId);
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