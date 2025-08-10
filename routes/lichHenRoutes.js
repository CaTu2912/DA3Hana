const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authenticateToken');
const {
  createLichHen,
  getLichHenByEmail,
  getAllLichHen,
  getLichHenById,
  updateTrangThai,
  deleteLichHen,
  updateLichHenById,
  checkDuplicateLichHen,
  getLichHenByDoctor,
  getTopDoctors,
  getTopChuyenKhoa,
  getRevenueByQuarter,
  // getPatientCountThisMonth,
  getMonthlyPatientCount // nếu bạn có thêm
} = require('../controllers/lichHenController');
// Route chính
router.post('/', authenticateToken, createLichHen);
router.get('/',authenticateToken, getAllLichHen); // GET /lichhen → lấy toàn bộ
router.get('/me', authenticateToken, getLichHenByEmail);
router.get('/doctor/me', authenticateToken, getLichHenByDoctor);
router.get('/top-doctors', getTopDoctors);
router.get('/top-chuyenkhoa', getTopChuyenKhoa);
router.get('/revenue-by-quarter', getRevenueByQuarter);
// router.get('/patient-count-month', getPatientCountThisMonth);
router.get("/monthly-patient-count", getMonthlyPatientCount); // ✅

router.post('/check-duplicate', checkDuplicateLichHen);
router.put('/:id', updateTrangThai);
router.put('/update/:id', updateLichHenById);
router.delete('/:id', deleteLichHen);
router.get('/:id', getLichHenById); // ĐỂ CUỐI CÙNG

module.exports = router;
