const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  adminId : String,
  userName : String,
  email : String,
  password : String,
  role : String,

  otp : String,
  otpExpires : Date
});

module.exports = mongoose.model('User', userSchema);