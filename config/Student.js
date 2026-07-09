const { DataTypes } = require("sequelize");
const seq = require("../config/db");

const Student = seq.define("Student" , {
    name : {type : DataTypes.STRING},
    CNE : {type : DataTypes.STRING},
    email : {type : DataTypes.STRING},
    filiere: {type : DataTypes.STRING}

})

module.exports = Student;