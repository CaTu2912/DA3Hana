import React, { useState } from "react";
import axios from "axios";
import DatePicker from "react-multi-date-picker";
import "react-multi-date-picker/styles/colors/purple.css";
import "../assets/css/lichlam.css";

const DangKyNgayGioKham = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [loading, setLoading] = useState(false);

  // Lấy ID bác sĩ từ localStorage
  const doctorId = localStorage.getItem("doctorId"); 
  // Hoặc nếu bạn lưu `Id` của hồ sơ bác sĩ:
  // const doctorId = JSON.parse(localStorage.getItem("doctorInfo"))?.Id;

  // Danh sách khung giờ
  const timeSlots = [
    "08:00-08:30",
    "08:30-09:00",
    "09:00-09:30",
    "09:30-10:00",
    "14:00-14:30",
    "14:30-15:00",
    "15:00-15:30",
    "15:30-16:00",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!doctorId) {
      alert("Không tìm thấy thông tin bác sĩ. Vui lòng đăng nhập lại.");
      return;
    }
    if (selectedDates.length === 0 || !selectedTime) {
      alert("Vui lòng chọn ngày và giờ khám.");
      return;
    }

    setLoading(true);
    try {
      await axios.put(`/api/hosocanhan/${doctorId}`, {
        Ngay: selectedDates.map(date => new Date(date).toISOString()),
        Gio: selectedTime
      });
      alert("Đăng ký ngày giờ khám thành công!");
      setSelectedDates([]);
      setSelectedTime("");
    } catch (err) { 
      console.error("Lỗi khi lưu:", err);
      alert("Không thể lưu ngày giờ khám.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>ĐĂNG KÝ NGÀY VÀ GIỜ KHÁM</h2>
      <div className="dklichlam-container">
        <form onSubmit={handleSubmit}>
          {/* Chọn nhiều ngày */}
          <div style={{ marginTop: 15 }}>
            <label>Ngày khám:</label>
            <DatePicker
              multiple
              value={selectedDates}
              onChange={setSelectedDates}
              format="YYYY-MM-DD"
              className="purple"
            />
          </div>

          {/* Chọn giờ khám */}
          <div style={{ marginTop: 15 }}>
            <label>Giờ khám:</label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              required
            >
              <option value="">-- Chọn giờ khám --</option>
              {timeSlots.map((time, idx) => (
                <option key={idx} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            style={{
              marginTop: 20,
              padding: "8px 15px",
              background: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: 5,
            }}
            disabled={loading}
          >
            {loading ? "Đang lưu..." : "Lưu lịch khám"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DangKyNgayGioKham;
