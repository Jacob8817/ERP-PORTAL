const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  stud_name: { type: String, required: true },
  password: { type: String, required: true},
  dashboard_dat: {
    stud_id: { type: String, required: true },
    official_mail: { type: String, required: true },
    blood: { type: String, required: true }
  },
  personal_dat: {
    batch: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, required: true },
    dob: { type: String, required: true },
    gender: { type: String, required: true },
    father: { type: String, required: true },
    mother: { type: String, required: true },
    guardian_mail: { type: String, required: true },
    PermanentAddress: { type: String, required: true },
    CurrentAddress: { type: String, required: true },
    PersonalMail: { type: String, required: true }
  },
  attendance_dat: {
    present: { type: String, required: true },
    max_attendance: { type: String, required: true },
    absent: { type: String, required: true }
  },
  marks_dat: {
    sub1: { type: String, required: true },
    sub2: { type: String, required: true },
    sub3: { type: String, required: true },
    sub4: { type: String, required: true },
    sub5: { type: String, required: true },
    sub6: { type: String, required: true },
    sub7: { type: String, required: true },
    sub8: { type: String, required: true }
  }
});


const Student = mongoose.model('Student', studentSchema);
module.exports = Student;
