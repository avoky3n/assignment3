const { default: mongoose } = require("mongoose");

let logModel = mongoose.Schema({
    vehicle:  String,
    entry: String,
    date: String,
    odometer: String,
    cost: String,
    notes: String 


},
{
    versionKey: false,
    collection:'carLogs',
});

module.exports = mongoose.model('Log', logModel);