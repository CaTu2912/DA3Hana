const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  TenDN: { type: String, required: true, unique: true },
  Matkhau: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['doctor', 'support', 'admin'], 
    
  }
});

module.exports = mongoose.model('Doctor', doctorSchema);
