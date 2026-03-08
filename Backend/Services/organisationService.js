const { orgModel } = require("../DBConnection/Models/organisationModel");
const {userModel} = require("../DBConnection/Models/userModel")
const {generateRandomString} = require("../Utilities/utils")
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const {transporter,generateHash} = require("../Utilities/utils")
const {inviteEmailTemplate} = require("../Utilities/mailTemplates/inviteAdminTemplate")



module.exports.getCompanies = async () => {
    try {
        const companies = await orgModel.find({ status: "active" });
        if (!companies || companies.length === 0) {
            return null;
        }
        return {
            statusCode: 200,
            message: "Companies Fetched Successfully.",
            data: companies
        }
    } catch (error) {
        throw error;
    }
}

module.exports.getCompany = async (compId) => {
    try {
        if (!compId) return {
            statusCode: 400,
            message: "enter valid compId",
            data: null
        }

        const company = await orgModel.findById({ _id: compId, status: "active" });
        if (!company || company.length === 0) {
            return null;
        }
        return {
            statusCode: 200,
            message: "Companies Fetched Successfully.",
            data: company
        }
    } catch (error) {
        throw error;
    }
}
module.exports.getCompanyDetails = async (adminId) => {
    try {
        if (!adminId) return {
            statusCode: 400,
            message: "enter valid adminId",
            data: null
        }

        const company = await userModel.aggregate([
            {
                $match: {
                    _id: new mongoose.Types.ObjectId(adminId),
                    status: "active",
                    role: "admin"
                }
            },
            {
                $lookup: {
                    from: "organisations",
                    localField: "orgId",
                    foreignField: "_id",
                    as: "companyDetails"
                }
            },
            {
                $unwind: "$companyDetails"
            },
            {
                $lookup: {
                    from: "users",
                    localField: "orgId",
                    foreignField: "orgId",
                    as: "companyUsers"
                }
            }
        ]);
        if (!company || company.length === 0) {
            return null;
        }
        return {
            statusCode: 200,
            message: "Companies Fetched Successfully.",
            data: company
        }
    } catch (error) {
        throw error;
    }
}

module.exports.registerCompany = async (payload) => {
    try {

        const { orgName, orgEmail, orgContact, name, employeeCode, email, adminId} = payload;

        if (!orgName || !orgEmail || !orgContact || !name || !employeeCode ||  !email || !adminId) {
            return {
                statusCode: 400,
                message: "enter valid data",
                data: null
            }
        }

        const isExist = await orgModel.findOne({ orgEmail: orgEmail, status: "active" });
        if (isExist) {
            return {
                statusCode: 400,
                message: "Company already exists",
                data: null
            }
        }

        const orgPayload = {
            orgName : orgName,
            orgEmail : orgEmail,
            orgContact: orgContact,
            createdBy: adminId
        }

        const registerOrg = await orgModel.insertOne(orgPayload);
        if (registerOrg._id) {

            const userExist = await userModel.findOne({ email: email, status: "active" });
            if (userExist) {
                return {
                    statusCode: 400,
                    message: "user already exists.",
                    data: null
                }
            }

            let hashPassword = generateRandomString();
            hashPassword = await bcrypt.hash(hashPassword,10);

            const { rawToken, hashToken, expiresAt } = generateHash();

            const orgAdminPayload = {
                name, 
                employeeCode, 
                email,
                password:hashPassword, 
                status: "inactive", 
                role:"admin", 
                orgId: registerOrg._id,
                setPasswordToken:hashToken,
                setPasswordTokenExpiry:expiresAt
            }

            const registerAdmin = await userModel.insertOne(orgAdminPayload);
            if(registerAdmin._id){

                const setPasswordLink = `${process.env.LOCALHOST}/users/set-password?token=${rawToken}`;
                
                const html = inviteEmailTemplate(name,setPasswordLink,expiresAt)
                
                const mailOptions = {
                            from :process.env.SMTP_USER,
                            to:payload?.email,
                            ...html
                }
                
                await transporter.sendMail(mailOptions)        

                return {
                    statusCode: 200,
                    message: "Companies registered Successfully, Reset Password email sent!",
                    data: null
                }
            }else{
                return {
                    statusCode: 500,
                    message: "Failed to register User Admin",
                    data: null
                }                
            }


        }

        return {
            statusCode: 400,
            message: "Failed to Register Company",
            data: null
        }

    } catch (error) {
        throw error;
    }
}


module.exports.updateCompany = async (payloadData) => {
    try {

        const { compId, ...payload } = payloadData;

        if (!compId) {
            return {
                statusCode: 400,
                message: "Company Id is required",
                data: null
            };
        }


        const updateFields = {};
        Object.keys(payload).forEach(key => {
            if (payload[key] !== undefined) {
                updateFields[key] = payload[key];
            }
        });

        if (Object.keys(updateFields).length === 0) {
            return {
                statusCode: 400,
                message: "No fields provided to update",
                data: null
            };
        }

        const updated = await orgModel.updateOne(
            { _id: compId, status: "active" },                 // filter
            { $set: updateFields }       // only update provided fields
        );

        if (updated.matchedCount === 0) {
            return {
                statusCode: 404,
                message: "Company not found",
                data: null
            };
        }

        if (updated.modifiedCount === 0) {
            return {
                statusCode: 204,
                message: "Failed to update.",
                data: null
            };
        }

        return {
            statusCode: 200,
            message: "Company updated successfully",
            data: null
        };


    } catch (error) {
        throw error;
    }
}


module.exports.deleteCompany = async (compId) => {
    try {

        if (!compId) {
            return {
                statusCode: 400,
                message: "enter valid company Id",
                data: null
            }
        }

        const isExist = await orgModel.findOne({ _id: compId, status: "active" });
        if (!isExist) {
            return {
                statusCode: 404,
                message: "Company Not Found.",
                data: null
            }
        }

        const deleteComp = await orgModel.updateOne({ _id: compId, status: "active" }, { $set: { "status": "inactive" } });
        if (deleteComp) {
            return {
                statusCode: 200,
                message: "Companies deleted Successfully.",
                data: null
            }
        }

        return {
            statusCode: 400,
            message: "Failed to deleted data",
            data: null
        }

    } catch (error) {
        throw error;
    }
}