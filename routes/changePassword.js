const express = require('express');
const bcrypt = require('bcrypt');
const Doctor = require('../models/Doctor');
const authenticateToken = require('../middleware/authenticateToken');

const router = express.Router();

router.post('/', authenticateToken, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
const doctor = await Doctor.findById(req.user.doctorId); // hoặc req.account nếu bạn đặt tên như vậy trong middleware

  if (!doctor) return res.status(404).json({ message: 'Không tìm thấy bác sĩ' });

  const isMatch = await bcrypt.compare(currentPassword, doctor.Matkhau);
  if (!isMatch) return res.status(401).json({ message: 'Mật khẩu hiện tại không đúng' });

  const hashed = await bcrypt.hash(newPassword, 10);
  doctor.Matkhau = hashed;
  await doctor.save();

  res.json({ message: 'Đổi mật khẩu thành công' });
});

module.exports = router;
