const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const hoSoCaNhanController = require('../controllers/hosocanhanController');

// Cấu hình lưu ảnh bằng multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Đảm bảo thư mục tồn tại
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
    cb(null, filename);
  },
});
const upload = multer({ storage });

// Route POST /api/hosocanhan
router.post('/', upload.single('Hinhanh'), hoSoCaNhanController.createDoctorProfile);
router.get('/', hoSoCaNhanController.getAllDoctors);
router.get('/:id', hoSoCaNhanController.getDoctorById);
router.put('/:id', upload.single('Hinhanh'), hoSoCaNhanController.updateDoctorProfile);
router.delete('/:id', hoSoCaNhanController.deleteDoctorProfile);

module.exports = router;
