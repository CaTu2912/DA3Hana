const mongoose = require('mongoose');

const HoSoCaNhanSchema = new mongoose.Schema({
  Id: { type: String, required: true, unique: true },
  Hoten: { type: String, required: true },
  Trinhdo: { type: String },
  Chuyenkhoa: { type: String },
  Quatrinhcongtac: { type: String },
  Quatrinhdaotao: { type: String }, // 👈 thêm vào
  Mota: { type: [String] },         // 👈 thêm vào (mảng mô tả)
  Khamvadeutri: { type: String },
  Hinhanh: { type: String },
  Ngay: { type: Date },
  Gio: { type: String },
  price: { type: String },          // 👈 thêm vào
});

module.exports = mongoose.model('HoSoCaNhan', HoSoCaNhanSchema);
