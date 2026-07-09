const { Sequelize } = require("sequelize");

const seq  = new Sequelize("gestionSchool" , "root" , "" , {
    host : "localhost" , 
    dialect : "mysql"
})

module.exports = seq;