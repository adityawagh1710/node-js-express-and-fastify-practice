const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type:String, enum:["TODO","IN_PROGRESS","DONE"], default:"TODO"},
  user: { type: mongoose.Schema.Types.ObjectId, ref:"User"}
},{timestamps:true});

module.exports = mongoose.model("Task", schema);