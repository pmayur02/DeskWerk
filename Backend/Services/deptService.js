const {departmentModel} = require("../DBConnection/Models/departmentModel");

exports.createDepartment = async (payload) => {
    try {

        const { deptName, deptEmail, deptContact, orgId, adminId } = payload;

        if (!deptName || !deptEmail || !deptContact || !orgId || !adminId) {
            return {
                statusCode: 404,
                message: "Missing Data",
                data: null
            }
        }

        const deptExist = await departmentModel.findOne({deptEmail:deptEmail});

        if(deptExist){
            return {
                statusCode:400,
                message:"Department already exists",
                data:null
            }
        }

        const department = await departmentModel.create({
            deptName,
            deptEmail,
            deptContact,
            orgId,
            createdBy: adminId
        });

        if (!department?._id) {
            return {
                statusCode: 404,
                message: "Failed to register department.",
                data: null
            }
        }

        return {
            statusCode: 201,
            message: "Department Registered Successfully.",
            data: null
        }

    } catch (error) {
        throw error;
    }
};

exports.getDepartments = async (orgId) => {
    try {

        if (!orgId) {
            return {
                statusCode: 400,
                message: "Missing orgId",
                data: null
            }
        }

        const departments = await departmentModel.find({
            orgId: orgId, status: "active"
        });
        if (!departments || departments.length === 0) {
            return {
                statusCode: 404,
                message: " Departments Not Found.",
                data: null
            }
        }

        return {
            statusCode: 200,
            message: "Departments Found Successfully.",
            data: departments
        }

    } catch (error) {
        throw error;
    }
};

exports.updateDepartment = async (req) => {
    try {
        const { id } = req.params;
        if (!id) {
            return {
                statusCode: 400,
                message: "Missing id",
                data: null
            }
        }

        if (!req?.body || Object.keys(req.body) === 0) {
            return {
                statusCode: 400,
                message: "No data provided to update data.",
                data: null
            }
        }

        req.body.updatedBy = req.user.id;

        await departmentModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        return {
            statusCode: 200,
            message: "Department updated Successfully.",
            data: null
        }
    } catch (error) {
        throw error;
    }
};

exports.deleteDepartment = async (id) => {
    try {
        if (!id) {
            return {
                statusCode: 400,
                message: "Missing orgId",
                data: null
            }
        }

        await departmentModel.findByIdAndUpdate(
            id,
            { "status": "inactive" },
            { new: true }
        );

        return {
            statusCode: 200,
            message: "Department deleted Successfully.",
            data: null
        }
    } catch (error) {
        throw error;
    }
};