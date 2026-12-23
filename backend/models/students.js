const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  adminId : String,
  profileImage : String,
  createAt : String,
  studentId : String,
  studentName : String,
  age : String,
  sex : String,
  email : String,
  course : String,
  contact : String,
  address : String,
  dateOfBirth : String,
  joiningDate : String,
  status :String,
  marks : Number,
  attendance : Number,

  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : 'User'
  }
});

module.exports = mongoose.model("Student", studentSchema);