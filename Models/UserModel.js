const mongoose = require('mongoose')
// Schems contains fields and their type and requires
const userSchema = mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    proPic:{
        type:String,
        default:''
    },
    bio:{
        type:String,
        default:'Book Store user'
    },
    userType:{
        type:String,
        default:'User'
    }
})
//here name will be plural and small letter 
// models are reprene
const userModel = mongoose.model('users',userSchema)

module.exports = userModel