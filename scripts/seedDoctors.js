const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Doctor = require('../models/Doctor'); // Đảm bảo file này KHÔNG yêu cầu Email nếu là bác sĩ
require('dotenv').config();

const doctorAccounts = [
  { TenDN: 'admin', Matkhau: '123456', QuyenTK: 'admin'},
  { TenDN: 'bsDoAnhVu', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsDoThiHue', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsDuongMinhTri', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeMinhChau', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsDuongThiThanhHuyen', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeQuocViet', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsTranthinga', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeThiNgocBich', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeQuocTu', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeXuanTai', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsHuynhTheVinh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenKhacDuc', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenThiHoaiAn', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenNgocNguyen', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenNgocThanh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenThiPhuongThao', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenThiLuuPhuong', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenTrongHung', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenTienThanh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenVanLy', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsPhamBinhNguyen', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsPhamVanBung', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsPhanVanHanh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsVuVanHoe', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsVuVanChinh',Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsDuongMinhTrinh',Matkhau: '123456', QuyenTK: 'doctor'},
  { TenDN: 'bsNguyenVanDoanh',Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenTrungDuong',Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsPhamNguyenSon', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeNhatVinh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsPhamThiQuynh', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: "bsNguyenXuanThanh", Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNguyenVanNghi',Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsTranMinhKhuyen',Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsLeSiTrung', Matkhau: '123456', QuyenTK: 'doctor'},
  { TenDN: 'bsPhamCongHuan', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsNgoThiBichPhuong', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'bsTranThiMyLan', Matkhau: '123456', QuyenTK: 'doctor' },
  { TenDN: 'hotrovien', Matkhau: '123456', QuyenTK: 'support' },
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Xóa toàn bộ dữ liệu cũ
    await Doctor.deleteMany({});
    console.log('Đã xóa toàn bộ bác sĩ cũ');

    for (let doc of doctorAccounts) {
      const hashed = await bcrypt.hash(doc.Matkhau, 10);
      await Doctor.create({
        TenDN: doc.TenDN,
        Matkhau: hashed,
        role: doc.QuyenTK 
      });
    }

    console.log('✅ Đã thêm bác sĩ và nhân viên hỗ trợ vào DB');
    process.exit();
  } catch (error) {
    console.error('❌ Lỗi khi seed bác sĩ:', error);
    process.exit(1);
  }
};

seedDoctors();
