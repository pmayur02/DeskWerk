const mongoose = require("mongoose");


const orgSchema = mongoose.Schema({
    orgName:{
        type:String,
        required:true
    },
    orgEmail:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    orgContact:{
        type:String,
        required:true
    },        
    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
    },
    status:{
        type:String,
        enum:["active","inactive"],
        default:"active"
    }       
},{ timestamps: true })


module.exports.orgModel = mongoose.model("organisation",orgSchema);