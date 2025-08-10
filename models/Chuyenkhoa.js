const mongoose = require('mongoose');

const ChuyenkhoaSchema = new mongoose.Schema({
  ten: { type: String, required: true },
  hinhanh: { type: String }, // đường dẫn ảnh
});

module.exports = mongoose.model('Chuyenkhoa', ChuyenkhoaSchema);
