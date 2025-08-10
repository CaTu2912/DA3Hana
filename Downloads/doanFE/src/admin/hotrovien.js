import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../assets/css/hotrovien.css";
import Sidebar from './Sidebar';
import { FaSignOutAlt, FaRegEye, FaRegCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { CiEdit } from "react-icons/ci";

const Hotrovien = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleLogout = () => {
    navigate("/Dangnhap");
  };

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/lichhen");
      if (!response.ok) throw new Error("Lỗi khi lấy danh sách lịch hẹn");
      const data = await response.json();
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateAppointmentStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/lichhen/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ TrangthaiLH: status }),
      });

      if (!response.ok) throw new Error("Lỗi khi cập nhật trạng thái");

      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === id ? { ...appt, TrangthaiLH: status } : appt
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa lịch hẹn này?")) return;

    try {
      const token = localStorage.getItem("token");
      await fetch(`http://localhost:5000/api/lichhen/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments((prev) => prev.filter((appt) => appt._id !== id));
      setShowDeleteModal(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteClick = (appointment) => {
    setAppointmentToDelete(appointment);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    fetchAppointments();
  }, [location.state?.refresh]);

  const confirmedCount = appointments.filter(
    (appt) => appt.TrangthaiLH === "Đã xác nhận"
  ).length;

  const filteredAppointments =
    activeTab === "all"
      ? appointments.filter(
          (appt) =>
            !["Đã xác nhận", "Đã hoàn thành"].includes(appt.TrangthaiLH)
        )
      : appointments.filter((appt) => appt.TrangthaiLH === "Đã xác nhận");

  const paginatedAppointments = filteredAppointments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const handlePrev = () => {
      if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const handleNext = () => {
      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    return (
      <div className="pagination">
        <button onClick={handlePrev} disabled={currentPage === 1}>
          &laquo;
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          &raquo;
        </button>
      </div>
    );
  };

  return (
    <div className="container-wrapper">
      <Sidebar />
      <div className="containerr">
        <main className="contentt">
          <h1>QUẢN LÝ BỆNH NHÂN</h1>
          <div className="cardd">
            <div className="card-header">
              <span
                onClick={() => {
                  setActiveTab("all");
                  setCurrentPage(1);
                }}
                className={activeTab === "all" ? "active-tab" : ""}
              >
                Chưa xác nhận (
                {
                  appointments.filter(
                    (appt) =>
                      !["Đã xác nhận", "Đã hoàn thành"].includes(appt.TrangthaiLH)
                  ).length
                }
                )
              </span>
              <span
                onClick={() => {
                  setActiveTab("confirmed");
                  setCurrentPage(1);
                }}
                className={activeTab === "confirmed" ? "active-tab" : ""}
              >
                Đã xác nhận ({confirmedCount})
              </span>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Tên</th>
                  <th>SĐT</th>
                  <th>Email</th>
                  <th>Ngày</th>
                  <th>Thời gian</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6">Đang tải...</td></tr>
                ) : error ? (
                  <tr><td colSpan="6">Lỗi: {error}</td></tr>
                ) : paginatedAppointments.length === 0 ? (
                  <tr><td colSpan="6">Không có dữ liệu</td></tr>
                ) : (
                  paginatedAppointments.map((appt) => (
                    <tr key={appt._id}>
                      <td>{appt.fullName || "N/A"}</td>
                      <td>{appt.phone || "N/A"}</td>
                      <td>{appt.email || "N/A"}</td>
                      <td>{appt.date ? new Date(appt.date).toLocaleDateString("vi-VN") : "N/A"}</td>
                      <td>{appt.time || "N/A"}</td>
                      <td>
                        {["Đang chờ xác nhận"].includes(appt.TrangthaiLH) && (
                          <button
                            onClick={() => updateAppointmentStatus(appt._id, "Đã xác nhận")}
                            className="action-button confirm"
                          >
                            <FaRegCheckCircle />
                          </button>
                        )}
                        <button
                        onClick={() => setSelectedAppointment(appt)}
                        className="action-button details"
                      >
                        <FaRegEye />
                      </button>

                        <button
                          onClick={() => navigate(`/appointment/edit/${appt._id}`)}
                          className="action-button edit"
                        >
                          <CiEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(appt)}
                          className="action-button delete"
                        >
                          <MdDeleteForever />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {renderPagination()}
          </div>
        </main>
      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Bạn có chắc chắn muốn xóa lịch hẹn này?</h3>
            <div>
              <button
                onClick={() =>
                  appointmentToDelete && deleteAppointment(appointmentToDelete._id)
                }
              >
                Xóa
              </button>
              <button onClick={() => setShowDeleteModal(false)}>Hủy</button>
            </div>
          </div>
        </div>
      )}
          {selectedAppointment && (
  <>
    <div className="modal-overlay" onClick={() => setSelectedAppointment(null)}></div>
    <div className="appointment-detail-modal">
  <h3>CHI TIẾT LỊCH HẸN</h3>
  <p><strong>Bác sĩ:</strong> {selectedAppointment.doctorName}</p>
      {/* Quốc tịch + Tỉnh/Thành */}
  <div className="info-row">
    <p><strong>Số điện thoại:</strong> {selectedAppointment.phone}</p>
    {/* <p><strong>Quốc tịch:</strong> {selectedAppointment.nationality}</p> */}
    <p><strong>Tỉnh/Thành:</strong> {selectedAppointment.city}</p>
  </div>
   {/* Ngày khám + Thời gian khám */}
  <div className="info-row">
    <p><strong>Ngày khám:</strong> {selectedAppointment.date}</p>
    <p><strong>Thời gian khám:</strong> {selectedAppointment.time}</p>
  </div>

  {/* Họ tên + Ngày sinh */}
  <div className="info-row">
    <p><strong>Họ tên:</strong> {selectedAppointment.fullName}</p>
    <p><strong>Ngày sinh:</strong> {selectedAppointment.dateOfBirth || '---'}</p>
  </div>
  



 

  {/* Các thông tin còn lại */}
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

export default Hotrovien;
