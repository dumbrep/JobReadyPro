const mongoose = require("mongoose")


const LogInSchema = new mongoose.Schema(
    {
        id:{
            type : Number,
            required : true
        },

        name :{
            type: String,
            required : true
        },
        email : {
            type :  String,
            required : true
        },
        password : {
            type:String,
            required : true
        }
    }
)
const loginModel =  mongoose.model("users" , LogInSchema) // model name , schema , collection name is defined on his own

module.exports= loginModel;
