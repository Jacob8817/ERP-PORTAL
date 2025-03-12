const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({

  classLevel: {
    type: String,
    required: true
  },
  subjectName: {
    type: [String],
    required: true
  },
  subjectCode: {
    type: [String],
    required: true
  },
  fullmarks: {
    type: [Number],
    required: true
  },
  attainedmarks: {
    type: [Number],
    
  },
  highestmarks: {
    type: [Number],
    
  }
});




const Subject = mongoose.model('Subject', subjectSchema);
module.exports = Subject;


