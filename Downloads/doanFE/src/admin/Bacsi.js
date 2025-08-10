import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../admin/Sidebar";
import "../assets/css/Bacsi.css";
import { FaFilter,FaSignOutAlt, FaRegEye } from "react-icons/fa";
import axios from "axios";

const Bacsi = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [appointmentsPerPage] = useState(5);
  const [loading, setLoading] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const doctorName = localStorage.getItem("doctorName");
  const username = localStorage.getItem("username");
  const getFullDoctorName = (username) => {
    const doctorMap = {
      bsDoAnhVu: "Thạc sĩ, Bs chuyên khoa Đỗ Anh Vũ",
      bsDoThiHue: "Bs chuyên khoa II Đỗ Thị Huệ",
      bsDuongMinhTri: "BSCKII Dương Minh Trí",
      bsbsDuongThiThanhHuyen: "Bs chuyên khoa I Dương Thị Thanh Huyền",
      bsHaVanQuyet: "Giáo sư, Tiến sĩ Hà Văn Quyết",
      bsHuynhTheVinh: "BSCKII Huỳnh Thế Vinh",
      bsLeMinhChau: "Tiến sĩ, Bs Lê Minh Châu",
      bsLeQuocTu: "Bs chuyên khoa I Lê Quốc Tú",
      bsLeQuocViet: "Tiến sĩ, Bác sĩ chuyên khoa II Lê Quốc Việt",
      bsLeThiNgocBich: "Bác sĩ Lê Thị Ngọc Bích",
      bsLeXuanTai: "Bác sĩ Lê Xuân Tài",
      bsNguyenKhacDuc: "TS.BS Nguyễn Khắc Đức",
      bsNguyenNgocNguyen: "Bác sĩ Nguyễn Ngọc Nguyên",
      bsNguyenNgocThanh: "BS Chuyên khoa II Nguyễn Ngọc Thành",
      bsNguyenThiHoaiAn: "Phó Giáo sư, Tiến sĩ, Bác sĩ Nguyễn Thị Hoài An",
      bsNguyenThiLuuPhuong: "BS Chuyên khoa II Nguyễn Thị Lưu Phương",
      bsNguyenThiPhuongThao: "Bác sĩ Chuyên khoa I Nguyễn Thị Phương Thảo",
      bsNguyenTienThanh: "Bác sĩ Chuyên khoa II Nguyễn Tiến Thành",
      bsNguyenTrongHung: "PGS.TS. Bác sĩ Nguyễn Trọng Hưng",
      bsNguyenVanLy: "Tiến sĩ, Bác sĩ Nguyễn Văn Lý",
      bsPhamBinhNguyen: "Tiến sĩ, Bác sĩ Phạm Bình Nguyên",
      bsPhamVanBung: "Tiến sĩ, Bác sĩ Phạm Văn Bùng",
      bsPhanVanHanh: "Bác sĩ Chuyên khoa II Phan Văn Hạnh",
      bsTranDuc: "PGS. TS. BS Trần Đức",
      bsTranThiMyNga: "Bác sĩ Chuyên khoa I Trần Thị Mỹ Nga",
      bsTranThiMyLan: "Trần Thị Mỹ Lan",
      bsVuVanChinh: "Vũ Văn Chinh"
    };
    return doctorMap[username] || username;
  };

  const fullName = getFullDoctorName(username);

  const handleLogout = () => {
    localStorage.removeItem("doctorName");
    navigate("/Dangnhap");
  };

const fetchAppointments = async () => {
  setLoading(true);
  try {
const token = localStorage.getItem("token");

    const response = await axios.get("http://localhost:5000/api/lichhen/doctor/me", {
      headers: {
      Authorization: `Bearer ${token}`
      },
    });

    const data = response.data;
    setAppointments(data);
  setFilteredAppointments(data);

  } catch (err) {
    if (err.response && err.response.status === 401) {
      setError("Không được phép truy cập. Vui lòng đăng nhập lại.");
    } else {
      setError("Bác sĩ không có lịch hẹn.");
    }
  } finally {
    setLoading(false);
  }
};
  const handleFilter = () => {
    let filtered = appointments;

    if (searchKeyword) {
      filtered = filtered.filter((appt) =>
        appt.fullName?.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    if (filterDate) {
      filtered = filtered.filter((appt) =>
        new Date(appt.date).toISOString().split("T")[0] === filterDate
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((appt) => appt.TrangthaiLH === statusFilter);
    }

    setFilteredAppointments(filtered);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (!fullName) {
      navigate("/Dangnhap");
    } else {
      fetchAppointments();
    }
  }, []);

  useEffect(() => {
    handleFilter();
  }, [searchKeyword, filterDate, statusFilter]);

  // Pagination
  const indexOfLast = currentPage * appointmentsPerPage;
  const indexOfFirst = indexOfLast - appointmentsPerPage;
  const currentAppointments = filteredAppointments.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredAppointments.length / appointmentsPerPage);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div className="containerr">
        <main className="content">
          <h1>Lịch hẹn của Bác sĩ {fullName}</h1>

         <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  }}
>
  <div style={{ display: "flex", alignItems: "center", flex: "1", maxWidth: "900px" }}>
    <input
      type="text"
      placeholder="Tìm theo tên bệnh nhân..."
      value={searchKeyword}
      onChange={(e) => setSearchKeyword(e.target.value)}
    />
    <button
      onClick={handleFilter}
      className="search-button">🔍
    </button>
  </div>

  <div style={{ position: "relative", marginLeft: "10px" }}>
    <button
      onClick={() => setShowFilters(!showFilters)}
      className="action-button filter-button"
      title="Lọc nâng cao"
    >
      <FaFilter />
    </button>

    {showFilters && (
      <div style={{
        position: "absolute",
        top: "45px",
        right: 0,
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        zIndex: 1000,
        minWidth: "250px"
      }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Ngày hẹn:</label><br />
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc", width: "100%" }}
          />
        </div>
        <div>
          <label>Trạng thái:</label><br />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: "6px", borderRadius: "4px", border: "1px solid #ccc", width: "100%" }}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="Đã xác nhận">Đã xác nhận</option>
            <option value="Đã hoàn thành">Đã hoàn thành</option>
          </select>
        </div>
      </div>
    )}
  </div>
</div>
 <div className="cardd">
            <table>
              <thead>
                <tr>
                  <th>Tên</th>
                  <th>Số điện thoại</th>
                  <th>Email</th>
                  <th>Ngày</th>
                  <th>Thời gian</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7">Đang tải...</td></tr>
                ) : error ? (
                  <tr><td colSpan="7">Lỗi: {error}</td></tr>
                ) : currentAppointments.length === 0 ? (
                  <tr><td colSpan="7">Không tìm thấy lịch hẹn</td></tr>
                ) : (
                  currentAppointments.map((appt) => (
                    <tr key={appt._id}>
                      <td>{appt.fullName || "N/A"}</td>
                      <td>{appt.phone || "N/A"}</td>
                      <td>{appt.email || "N/A"}</td>
                      <td>
                        {appt.date
                          ? new Date(appt.date).toLocaleDateString("vi-VN", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })
                          : "N/A"}
                      </td>
                      <td>{appt.time || "N/A"}</td>
                      <td>{appt.TrangthaiLH}</td>
                      <td>
                        <button
                          onClick={() => setSelectedAppointment(appt)}
                          className="action-button details"
                        >
                          <FaRegEye />
                        </button>

                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div style={{ marginTop: "15px", display: "flex", justifyContent: "center", gap: "10px" }}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </main>
      </div>
      {selectedAppointment && (
  <>
    <div className="modal-overlay" onClick={() => setSelectedAppointment(null)}></div>
    <div className="appointment-detail-modal">
      <h3>CHI TIẾT LỊCH HẸN</h3>
      <p><strong>Bác sĩ:</strong> {selectedAppointment.doctorName}</p>
      
      <div className="info-row">
        <p><strong>Số điện thoại:</strong> {selectedAppointment.phone}</p>
        {/* <p><strong>Quốc tịch:</strong> {selectedAppointment.nationality}</p> */}
        <p><strong>Tỉnh/Thành:</strong> {selectedAppointment.city}</p>
      </div>
      <div className="info-row">
        <p><strong>Ngày khám:</strong> {selectedAppointment.date}</p>
        <p><strong>Thời gian khám:</strong> {selectedAppointment.time}</p>
      </div>

      <div className="info-row">
        <p><strong>Họ tên:</strong> {selectedAppointment.fullName}</p>
        <p><strong>Ngày sinh:</strong> {selectedAppointment.dateOfBirth || "---"}</p>
      </div>



      <p><strong>Email:</strong> {selectedAppointment.email}</p>
      <p><strong>Lý do khám:</strong> {selectedAppointment.reason}</p>
      <p><strong>Trạng thái:</strong> {selectedAppointment.TrangthaiLH}</p>

      <button className="close-button" onClick={() => setSelectedAppointment(null)}>Đóng</button>
    </div>
  </>
)}

    </div>
  );
};

export default Bacsi;
