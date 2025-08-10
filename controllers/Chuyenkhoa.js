const Chuyenkhoa = require('../models/Chuyenkhoa');

exports.createChuyenkhoa = async (req, res) => {
  try {
    const { ten } = req.body;
    const hinhanh = req.file ? req.file.path : '';

    const newCK = new Chuyenkhoa({ ten, hinhanh });
    await newCK.save();

    res.status(201).json({ message: 'Thêm chuyên khoa thành công!' });
  } catch (error) {
    console.error('Lỗi thêm chuyên khoa:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

exports.getAllChuyenkhoa = async (req, res) => {
  try {
    const data = await Chuyenkhoa.find();
    res.status(200).json(data);
  } catch (error) {
    console.error('Lỗi lấy danh sách chuyên khoa:', error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};
