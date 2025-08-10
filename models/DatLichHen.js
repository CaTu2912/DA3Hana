const mongoose = require('mongoose');

const DatLichHenSchema = new mongoose.Schema({
    fullName: { type: String, required: true },            // Họ tên người đặt
    phone: { type: String, required: true },               // Số điện thoại
    email: { type: String },                               // Email
    dateOfBirth: { type: String, required: true },         // Ngày sinh (có thể dùng Date nếu định dạng chuẩn)
    nationality: { type: String },                         // Quốc tịch
    province: { type: String },                            // Tỉnh/Thành
    city: { type: String },                                // Quận/Huyện
    address: { type: String, required: true },             // Địa chỉ
    reason: { type: String },                              // Lý do khám
    time: { type: String, required: true },                // Giờ khám
    date: { type: String, required: true },                // Ngày khám (có thể dùng Date)
    doctorName: { type: String, required: true },          // Tên bác sĩ
    TrangthaiLH: { type: String, default: 'Đang chờ xác nhận' },     // Trạng thái lịch hẹn
  });

module.exports = mongoose.model('DatLichHen', DatLichHenSchema);
