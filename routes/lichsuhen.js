const express = require('express');
const router = express.Router();
const LichHen = require('../models/LichHen');
const { v4: uuidv4 } = require('uuid');
const authenticateToken = require('../middleware/authenticateToken'); // Middleware xác thực

// Lấy danh sách lịch hẹn theo email người dùng
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userEmail = req.user.email; // lấy email từ token
    const trangthai = req.query.trangthai; // optional filter

    const query = { email: userEmail };
    if (trangthai) {
      query.TrangthaiLH = trangthai;
    }

    const lichsuhen = await LichHen.find(query).sort({ date: -1 });

    res.status(200).json({ success: true, data: lichsuhen });
  } catch (error) {
    console.error('Lỗi khi lấy lịch sử hẹn:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});
// POST: Tạo lịch hẹn mới
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { HoTen, SDT, GioiTinh, DiaChi, NgayKham, GioKham, doctorName } = req.body;
    const email = req.user.email;

    const lichHen = new LichHen({
      MaLH: uuidv4(),
      fullName: HoTen,
      phone: SDT,
      email,
      address: DiaChi,
      date: new Date(NgayKham),
      time: GioKham,
      doctorName
    });

    await lichHen.save();
    res.status(201).json({ success: true, message: 'Đặt lịch thành công', data: lichHen });
  } catch (error) {
    console.error('Lỗi khi tạo lịch hẹn:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
});

module.exports = router;
