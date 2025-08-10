const mongoose = require('mongoose');

const TaiKhoanSchema = new mongoose.Schema({
  TenDN: { type: String, required: true, unique: true },
  Sdt: { type: String, required: true },
  Email: { type: String, required: true, unique: true },
  Matkhau: { type: String, required: true },
  Gioitinh: { type: String, enum: ["Nam", "Nữ", "Khác"], default: "Nam" },
  isVerified: { type: Boolean, default: false }
});

module.exports = mongoose.model('TaiKhoan', TaiKhoanSchema);