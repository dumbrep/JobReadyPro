
const mongoose = require("mongoose")

const sequenceSchema = new mongoose.Schema(
    {
        id:{
            type : String,
            required : true
        },

        seq:{
            type : Number,
            required : true
        }

    }
)


const sequenceModel = mongoose.model("sequences", sequenceSchema)

module.exports= sequenceModel