const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  code: {
    type: String,
    unique: true,
    match: [/^\d{8}$/, "Code must be 8 digits"],
    
    sparse: true
  },
  role: { type: String, enum: ["student", "professor", "admin"], required: true },
  dep: { type: String },
  year: { type: String },
  password: { 
    type: String, 
    required: function() { return this.role !== 'student'; }  
  },
  GPA: {
    type: String,
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
