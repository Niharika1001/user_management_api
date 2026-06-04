const mongoose =
require("mongoose");

const userSchema =
new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  age:{
    type:Number,
    min:0,
    max:150
  },

  phone:{
    type:String
  },

  city:{
    type:String
  }

},{
  timestamps:true
});

module.exports =
mongoose.model(
  "User",
  userSchema
);