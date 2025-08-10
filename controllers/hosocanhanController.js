const HoSoCaNhan = require('../models/HoSoCaNhan');

exports.createDoctorProfile = async (req, res) => {
  try {
    const {
      Id,
      Hoten,
      Trinhdo,
      Chuyenkhoa,
      Quatrinhcongtac,
      Quatrinhdaotao,
      Mota,
      Khamvadeutri,
      Ngay,
      Gio,
      price
    } = req.body;

    const newDoctor = new HoSoCaNhan({
      Id,
      Hoten,
      Trinhdo,
      Chuyenkhoa,
      Quatrinhcongtac,
      Quatrinhdaotao,
      Mota: Mota ? JSON.parse(Mota) : [],
      Khamvadeutri,
      Ngay,
      Gio,
      price,
      Hinhanh: req.file ? req.file.path : ''
    });

    await newDoctor.save();
    res.status(201).json({ message: 'Thêm hồ sơ bác sĩ thành công!' });
  } catch (error) {
    console.error('Lỗi khi thêm hồ sơ bác sĩ:', error.message);
    res.status(500).json({ message: 'Lỗi server khi tạo hồ sơ' });
  }
};
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await HoSoCaNhan.find();
    res.status(200).json(doctors);
  } catch (err) {
    console.error("Lỗi khi lấy danh sách bác sĩ:", err);
    res.status(500).json({ message: "Lỗi server khi lấy dữ liệu" });
  }
};
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await HoSoCaNhan.findOne({ Id: req.params.id });
    if (!doctor) {
      return res.status(404).json({ message: 'Không tìm thấy bác sĩ' });
    }
    res.status(200).json(doctor);
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server khi lấy bác sĩ theo ID' });
  }
};
exports.updateDoctorProfile = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const {
      Hoten,
      Trinhdo,
      Chuyenkhoa,
      Quatrinhcongtac,
      Quatrinhdaotao,
      Mota,
      Khamvadeutri,
      Ngay,
      Gio,
      price
    } = req.body;

    const updateData = {
      Hoten,
      Trinhdo,
      Chuyenkhoa,
      Quatrinhcongtac,
      Quatrinhdaotao,
      Khamvadeutri,
      Ngay,
      Gio,
      price,
    };

    if (Mota) {
      try {
        updateData.Mota = JSON.parse(Mota);
      } catch (e) {
        return res.status(400).json({ message: 'Mô tả không đúng định dạng JSON.' });
      }
    }

    if (req.file) {
      updateData.Hinhanh = req.file.path;
    }

    const updatedDoctor = await HoSoCaNhan.findOneAndUpdate(
      { Id: doctorId },
      updateData,
      { new: true }
    );

    if (!updatedDoctor) {
      return res.status(404).json({ message: 'Không tìm thấy bác sĩ để cập nhật' });
    }

    res.status(200).json({ message: 'Cập nhật hồ sơ bác sĩ thành công!', data: updatedDoctor });
  } catch (error) {
    console.error('Lỗi khi cập nhật hồ sơ:', error);
    res.status(500).json({ message: 'Lỗi server khi cập nhật hồ sơ' });
  }
};
exports.deleteDoctorProfile = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const deleted = await HoSoCaNhan.findOneAndDelete({ Id: doctorId });

    if (!deleted) {
      return res.status(404).json({ message: 'Không tìm thấy bác sĩ để xoá' });
    }

    res.status(200).json({ message: 'Xoá hồ sơ bác sĩ thành công!' });
  } catch (error) {
    console.error('Lỗi khi xoá hồ sơ:', error);
    res.status(500).json({ message: 'Lỗi server khi xoá hồ sơ' });
  }
};



