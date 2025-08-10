const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const controller = require('../controllers/Chuyenkhoa');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, filename);
  },
});
const upload = multer({ storage });

router.post('/', upload.single('hinhanh'), controller.createChuyenkhoa);
router.get('/', controller.getAllChuyenkhoa);

module.exports = router;
