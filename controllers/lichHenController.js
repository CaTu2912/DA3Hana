const LichHen = require('../models/LichHen');
const { v4: uuidv4 } = require('uuid');


// Tạo lịch hẹn mới
exports.createLichHen = async (req, res) => {
  try {
    console.log("Dữ liệu nhận từ client:", req.body);
    const {
      fullName, phone, dateOfBirth, nationality, province, city, address,
      reason, time, date, doctorName, examName, price
    } = req.body;
    // Nếu không có doctorName thì phải có examName và price (dành cho gói dịch vụ)
if (!doctorName && (!examName || !price)) {
  return res.status(400).json({ message: 'Thiếu thông tin gói dịch vụ hoặc tên bác sĩ' });
}


    // Kiểm tra trùng lịch nếu là bác sĩ
    if (doctorName) {
      const existing = await LichHen.findOne({ doctorName, date, time });
      if (existing) {
        return res.status(400).json({ message: 'Khung giờ này đã được đặt với bác sĩ. Vui lòng chọn khung giờ khác.' });
      }
    }

    const email = req.user.email;
    const generateMaLH = () => 'LH' + Date.now();
    

    const newLichHen = new LichHen({
      MaLH: generateMaLH(),
      fullName,
      phone,
      email,
      dateOfBirth,
      nationality,
      province,
      city,
      address,
      reason,
      time,
      date,
      doctorName,
      examName,
      price
    });

    await newLichHen.save();
    res.status(201).json({ message: 'Đặt lịch thành công', lichHen: newLichHen });

  } catch (error) {
    console.error("Lỗi khi tạo lịch hẹn:", error);
    res.status(500).json({ message: "Lỗi server khi tạo lịch hẹn", error: error.message });
  }
};


// POST /api/lichhen/check-duplicate
exports.checkDuplicateLichHen = async (req, res) => {
  try {
    const { doctorName, date, time } = req.body;
    const exists = await LichHen.findOne({ doctorName, date, time });

    if (exists) {
      return res.status(400).json({ message: 'Khung giờ này đã được đặt' });
    }

    res.status(200).json({ message: 'Khung giờ còn trống' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};



// Lấy toàn bộ lịch hẹn (có thể lọc theo doctorName)
exports.getAllLichHen = async (req, res) => {
  try {
    const { doctorName } = req.query;
    const query = doctorName ? { doctorName } : {};
    const lichHen = await LichHen.find(query).sort({ NgayKham: 1, GioKham: 1 });
    res.json(lichHen);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lấy lịch hẹn của người dùng (dựa vào email)
exports.getLichHenByEmail = async (req, res) => {
  try {
    const email = req.user.email; // Lấy email từ token

    // Lọc lịch hẹn theo email
    const lichHen = await LichHen.find({ email });
    if (lichHen.length === 0) {
      return res.status(404).json({ message: 'Không có lịch hẹn nào' });
    }
    res.json(lichHen);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lấy lịch hẹn theo ID

exports.getLichHenById = async (req, res) => {
  try {
    const lichHen = await LichHen.findById(req.params.id);
    if (!lichHen) {
      return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
    }
    res.json(lichHen);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

// Cập nhật trạng thái lịch hẹn
exports.updateTrangThai = async (req, res) => {
  try {
    const { id } = req.params; // lấy id từ URL
    const { TrangthaiLH } = req.body; // lấy trạng thái mới từ body

    const lichHen = await LichHen.findByIdAndUpdate(
      id,
      { TrangthaiLH },
      { new: true } // trả về tài liệu sau khi cập nhật
    );

    if (!lichHen)
      return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });

    res.json(lichHen);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Xóa lịch hẹn
exports.deleteLichHen = async (req, res) => {
  try {
    const { id } = req.params;
    const lichHen = await LichHen.findByIdAndDelete(id);
    if (!lichHen) return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
    res.json({ message: 'Đã xóa lịch hẹn thành công' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// Cập nhật toàn bộ thông tin lịch hẹn
exports.updateLichHenById = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const lichHen = await LichHen.findByIdAndUpdate(id, updateData, {
      new: true, // Trả về dữ liệu sau khi update
      runValidators: true // Áp dụng các ràng buộc trong schema
    });

    if (!lichHen) {
      return res.status(404).json({ message: 'Không tìm thấy lịch hẹn' });
    }

    res.json({ message: 'Cập nhật thành công', lichHen });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server khi cập nhật lịch hẹn', error: err.message });
  }
};
// API: Top bác sĩ được đặt lịch nhiều nhất
// [GET] /api/lichhen/top-doctors
exports.getTopDoctors = async (req, res) => {
  try {
    console.log("Đang truy vấn top-doctors...");
    const result = await LichHen.aggregate([
      { $match: { doctorName: { $ne: null } } },
      {
        $group: {
          _id: "$doctorName",
          appointmentCount: { $sum: 1 }
        }
      },
      { $sort: { appointmentCount: -1 } },
      { $limit: 10 },
      {
        $project: {
          _id: 0,
          doctorName: "$_id",
          appointmentCount: 1
        }
      }
    ]);

    console.log("Kết quả truy vấn:", result);
    res.status(200).json(result);
  } catch (err) {
    console.error("Lỗi truy vấn top-doctors:", err);
    res.status(500).json({ error: "Lỗi server khi lấy top bác sĩ" });
  }
};
const HoSoCaNhan = require("../models/HoSoCaNhan");

exports.getTopChuyenKhoa = async (req, res) => {
  try {
    // Lấy tất cả lịch hẹn có doctorName
    const appointments = await LichHen.find({ doctorName: { $ne: null } });

    // Lấy tất cả bác sĩ từ HoSoCaNhan
    const doctors = await HoSoCaNhan.find();

    // Tạo map từ tên bác sĩ => chuyên khoa
    const doctorToChuyenKhoa = {};
    doctors.forEach((doc) => {
      doctorToChuyenKhoa[doc.Hoten] = doc.Chuyenkhoa || "Không rõ";
    });

    // Đếm lịch hẹn theo chuyên khoa
    const chuyenKhoaCount = {};
    appointments.forEach((apt) => {
      const ck = doctorToChuyenKhoa[apt.doctorName] || "Không rõ";
      chuyenKhoaCount[ck] = (chuyenKhoaCount[ck] || 0) + 1;
    });

    // Tìm chuyên khoa có nhiều lịch hẹn nhất
    let top = { chuyenKhoa: "Không có dữ liệu", totalAppointments: 0 };
    for (const ck in chuyenKhoaCount) {
      if (chuyenKhoaCount[ck] > top.totalAppointments) {
        top = { chuyenKhoa: ck, totalAppointments: chuyenKhoaCount[ck] };
      }
    }

    res.json(top);
  } catch (error) {
    console.error("Lỗi getTopChuyenKhoa:", error);
    res.status(500).json({ error: "Server error" });
  }
};
// Lấy lịch hẹn dành cho bác sĩ đang đăng nhập
exports.getLichHenByDoctor = async (req, res) => {
  try {
    const doctorName = req.user.doctorName;

    const lichHen = await LichHen.find({ doctorName });

    if (lichHen.length === 0) {
      return res.status(404).json({ message: 'Bác sĩ chưa có lịch hẹn nào' });
    }

    // Thêm doctorName vào từng object
    const result = lichHen.map(item => ({
      ...item.toObject(),
      doctorName
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//**/ */
// 2. Doanh thu theo quý
// Doanh thu theo quý (theo trường `date` và `price`)
exports.getRevenueByQuarter = async (req, res) => {
  try {
    const data = await LichHen.aggregate([
      {
        $match: {
          price: { $gt: 0 },       // Chỉ tính các lịch có giá
          date: { $ne: null }      // Đảm bảo có ngày khám
        }
      },
      {
        $group: {
          _id: {
            year: { $year: { $toDate: "$date" } },
            quarter: {
              $ceil: { $divide: [{ $month: { $toDate: "$date" } }, 3] }
            }
          },
          revenue: { $sum: "$price" }
        }
      },
      {
        $project: {
          _id: 0,
          year: "$_id.year",
          quarter: { $concat: ["Q", { $toString: "$_id.quarter" }] },
          revenue: 1
        }
      },
      { $sort: { year: 1, quarter: 1 } }
    ]);

    res.json(data);
  } catch (err) {
    console.error("Lỗi getRevenueByQuarter:", err);
    res.status(500).json({ message: 'Lỗi server', error: err.message });
  }
};

// 3. Số bệnh nhân trong tháng
exports.getMonthlyPatientCount = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();

    const result = await LichHen.aggregate([
      {
        $match: {
          date: {
            $gte: `${currentYear}-01-01`,
            $lt: `${currentYear + 1}-01-01`
          }
        }
      },
      {
        $group: {
          _id: { month: { $month: { $toDate: "$date" } } },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          month: "$_id.month",
          count: 1
        }
      },
      { $sort: { month: 1 } }
    ]);

    res.json(result);
  } catch (err) {
    console.error("Lỗi getMonthlyPatientCount:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
