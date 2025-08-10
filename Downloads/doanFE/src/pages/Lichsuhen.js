import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/Lichsuhen.css";

const LichSuHen = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("LocalStorage token:", token);

    const fetchAppointments = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/lichhen/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("API Response:", response.data);
        setAppointments(response.data);
      } catch (err) {
        console.log("API Error:", err.response?.data || err.message);
        if (err.response?.status === 401) {
          setError("Vui lòng đăng nhập để xem lịch hẹn");
        } else if (err.response?.status === 404) {
          setError("Không có lịch hẹn nào");
        } else {
          setError("Không thể tải dữ liệu lịch hẹn");
        }
      } finally {
        setLoading(false);
      }
    };

    if (!token) {
      setError("Vui lòng đăng nhập để xem lịch hẹn");
      setLoading(false);
    } else {
      fetchAppointments();
    }
  }, []);

  return (
    <div className="appointments-container">
      <h2>LỊCH SỬ ĐẶT LỊCH</h2>
      {loading ? (
        <p>Đang tải...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : appointments.length === 0 ? (
        <p>Chưa có lịch hẹn nào.</p>
      ) : (
        <table className="appointments-table">
          <thead>
            <tr>
              {/* <th>Mã Lịch</th> */}
              <th>Ngày</th>
              <th>Giờ</th>
              <th>Bác Sĩ</th>
              <th>Trạng Thái</th>
              <th>Chi Tiết</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment._id}>
                {/* <td>{appointment.MaLH || "N/A"}</td> */}
                <td>
                  {appointment.date 
                    ? new Date(appointment.date).toLocaleDateString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      }) 
                    : "N/A"}
                </td>
                <td>{appointment.time || "N/A"}</td>
                <td>{appointment.doctorName || "N/A"}</td>
                <td>{appointment.TrangthaiLH || "Đã đặt"}</td>
                <td>
                  <button onClick={() => setSelectedAppointment(appointment)}>Xem</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Hiển thị chi tiết lịch hẹn */}
    {selectedAppointment && (
  <>
    <div className="modal-overlay" onClick={() => setSelectedAppointment(null)}></div>
    <div className="appointment-detail-modal">
  <h3>CHI TIẾT LỊCH HẸN</h3>
  <p><strong>Bác sĩ:</strong> {selectedAppointment.doctorName}</p>
    <p><strong>Số điện thoại:</strong> {selectedAppointment.phone}</p>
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
  

  {/* Quốc tịch + Tỉnh/Thành */}
  <div className="info-row">
    <p><strong>Quốc tịch:</strong> {selectedAppointment.nationality}</p>
    <p><strong>Tỉnh/Thành:</strong> {selectedAppointment.province}</p>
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

export default LichSuHen;
