const mongoose = require('mongoose');

const fullmarkSchema = new mongoose.Schema({
  fullmarks: {
    type: [Number],
    required: true
  },
  collegeId: {
    type: String,
    required: true
  },
  highestmarks: {
    type: [Number],
    required: true
  },
  attainedmarks: {
    type: [Number],
    default:0
  }
  
});

const Ut1 = mongoose.model('Unit1', fullmarkSchema);
const Ut2 = mongoose.model('Unit2', fullmarkSchema);
const Halfyearly = mongoose.model('Halfyearly', fullmarkSchema);
const Ut3 = mongoose.model('Unit3', fullmarkSchema);
const Ut4 = mongoose.model('Unit4', fullmarkSchema);
const Annual = mongoose.model('Annual', fullmarkSchema);

module.exports = { Ut1, Ut2, Halfyearly, Ut3, Ut4, Annual };
