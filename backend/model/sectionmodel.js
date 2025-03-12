import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
    sectionName: {
      type: String,
      required: true
    }
  });

  const Section = mongoose.model('Section', sectionSchema);

  module.exports = { Section };