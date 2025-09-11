const mongoose = require("mongoose");

const subSectionSchema = new mongoose.Schema({

   title: {
    type: String,
   },
   timeDuration: {
    type: String,
   },
   descritpion:{
    type: String,
   },

});

module.exports = mongoose.model("SubSection", subSectionSchema);