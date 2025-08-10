const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');

// Đăng nhập doctor/hotrovien/admin
router.post("/doctor", async (req, res) => {
  const { TenDN, Matkhau } = req.body;

  try {
    // Tìm tài khoản
    const doctor = await Doctor.findOne({ TenDN });

    if (!doctor) {
      return res.status(404).json({ message: "Tài khoản không tồn tại" });
    }

    // Kiểm tra mật khẩu
    if (!Matkhau || !doctor.Matkhau) {
      return res.status(400).json({ message: "Thiếu mật khẩu hoặc lỗi tài khoản" });
    }

    const validMatkhau = await bcrypt.compare(Matkhau, doctor.Matkhau);
    if (!validMatkhau) {
      return res.status(401).json({ message: "Mật khẩu không đúng" });
    }

    // Lấy role từ DB: hỗ trợ cả QuyenTK và role
    let rawRole = (doctor.QuyenTK || doctor.role || "").toLowerCase();

    // Chuẩn hóa role: "support" -> "hotrovien"
    let role = rawRole === "support" ? "hotrovien" : rawRole;

    // Nếu role không hợp lệ thì trả về lỗi
    if (!["doctor", "hotrovien", "admin"].includes(role)) {
      return res.status(403).json({ message: `Role không hợp lệ: ${role}` });
    }

    // Tạo token JWT
   const token = jwt.sign(
  {
    id: doctor._id,
    role,
    doctorName: doctor.Hoten, // ✅ Lấy từ MongoDB — cần trùng với trường trong lichhens
    username: doctor.TenDN     // 👈 nếu bạn cần sử dụng username phía frontend
  },
  process.env.JWT_SECRET || "secret",
  { expiresIn: "1d" }
);

    // Xóa mật khẩu khi trả về
    const doctorData = doctor.toObject();
    delete doctorData.Matkhau;

    // Truyền role chuẩn hóa cho FE
    doctorData.role = role;

    // Trả về
    res.status(200).json({
      message: "Đăng nhập thành công",
      token,
      doctor: doctorData
    });

  } catch (error) {
    console.error("Lỗi đăng nhập:", error);
    res.status(500).json({ message: "Lỗi máy chủ" });
  }
});

module.exports = router;
