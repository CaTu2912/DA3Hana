import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/Dashboard.css"; // Reuse the same CSS
import { FaArrowLeft } from "react-icons/fa";

const AppointmentDetails = () => {
  const { id } = useParams(); // Get appointment ID from URL
  const navigate = useNavigate();
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch appointment details
  const fetchAppointment = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/api/lichhen`);
      if (!response.ok) {
        throw new Error("Lỗi khi lấy chi tiết lịch hẹn");
      }
      const data = await response.json();
      const found = data.find((item) => item._id === id);
      setAppointment(found);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchAppointment();
  }, [id]);

  return (
    <div className="containeer">
      {/* Back Button */}
      <div className="back-icon" onClick={() => navigate(-1)}>
        <FaArrowLeft size={30} color="#6f42c1" />
      </div>

      {/* Main Content */}
      <main className="content">
        <h1>Chi tiết lịch hẹn</h1>
        <div className="cardd">
          {loading ? (
            <p>Đang tải...</p>
          ) : error ? (
            <p className="error">Lỗi: {error}</p>
          ) : appointment ? (
            <div className="appointment-details">
              <div className="detail-item">
                <span className="label">ID:</span>
                <span>{appointment._id}</span>
              </div>
              <div className="detail-item">
                <span className="label">Tên bệnh nhân:</span>
                <span>{appointment.fullName}</span>
              </div>
              <div className="detail-item">
                <span className="label">Số điện thoại:</span>
                <span>{appointment.phone}</span>
              </div>
              <div className="detail-item">
                <span className="label">Email:</span>
                <span>{appointment.email}</span>
              </div>
              <div className="detail-item">
                <span className="label">Ngày sinh:</span>
                <span>
                  {appointment.dateOfBirth
                    ? new Date(appointment.dateOfBirth).toLocaleDateString(
                        "vi-VN"
                      )
                    : "Chưa cung cấp"}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Quốc tịch:</span>
                <span>{appointment.nationality || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Tỉnh/Thành phố:</span>
                <span>{appointment.province || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Quận/Huyện:</span>
                <span>{appointment.city || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Địa chỉ:</span>
                <span>{appointment.address || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Lý do khám:</span>
                <span>{appointment.reason || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Thời gian:</span>
                <span>{appointment.time}</span>
              </div>
              <div className="detail-item">
                <span className="label">Ngày:</span>
                <span>
                  {new Date(appointment.date).toLocaleDateString("vi-VN")}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Bác sĩ:</span>
                <span>{appointment.doctorName || "Chưa cung cấp"}</span>
              </div>
              <div className="detail-item">
                <span className="label">Trạng thái:</span>
                <span>{appointment.TrangthaiLH}</span>
              </div>
            </div>
          ) : (
            <p>Không tìm thấy lịch hẹn</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default AppointmentDetails;