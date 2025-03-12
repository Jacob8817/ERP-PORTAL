const mongoose = require('mongoose');

const attainedSchema = new mongoose.Schema({
  attainedmarks: {
    type: String,
    required: true
  },
  fullmarks: {
    type: String,
    required: true
  },
  subjectCode: {
    type: String,
    required: true
  },
  highestmarks: {
    type: String,
    required: true
  },
  collegeid: {
    type: String,
    required: true
  }
});

const Attained = mongoose.model('Attained', attainedSchema); 
module.exports = Attained;
