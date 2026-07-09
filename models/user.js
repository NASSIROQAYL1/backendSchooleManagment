const { DataTypes } = require("sequelize");
const seq = require("../config/db");

const User = seq.define("User" , {
    username : {type : DataTypes.STRING},
    password : {type : DataTypes.STRING},
    role : {type : DataTypes.STRING}

})

module.exports = User;