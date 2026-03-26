

const mongoose = require("mongoose")

const empSchema = new mongoose.Schema({
    empName: {
        type: String,
        require: false
    },

    empCity: {
        type: String,
        require: false
    },


    empNo: {
        type: Number,
        require: false
    },


    empSalary: {
        type: Number,
        require: false
    },



})


module.exports = mongoose.model("empdata",empSchema);

