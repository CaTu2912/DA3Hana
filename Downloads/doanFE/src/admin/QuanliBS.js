import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../admin/Sidebar";
import { FaUserMd, FaPlusCircle, FaListUl } from "react-icons/fa";
import axios from "axios";
import "../assets/css/Dashboard.css";

const QuanliBS = () => {
  const navigate = useNavigate();
  const [topDoctors, setTopDoctors] = useState([]);
  const [mostBookedDoctor, setMostBookedDoctor] = useState(null);

  useEffect(() => {
    const fetchTopDoctors = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/lichhen/top-doctors");
        const data = response.data;

        setTopDoctors(data.slice(0, 5));
        setMostBookedDoctor(data[0]);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu bác sĩ:", error);
      }
    };

    fetchTopDoctors();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div className="dashboard-container">
        <h2 className="dashboard-title">QUẢN LÝ BÁC SĨ</h2>

        {/* Dashboard Stats */}
        <div className="dashboard-stats">
          {/* Thêm bác sĩ */}
          <div className="dashboard-card hoverable" onClick={() => navigate("/ThemBs")}>
            <h4>Thêm bác sĩ</h4>
            <div className="dashboard-highlight">
              <FaPlusCircle size={40} className="highlight-icon" />
              <div>
                <strong>Thêm mới</strong>
                <p>Nhấn để chuyển trang</p>
              </div>
            </div>
          </div>

          {/* Bác sĩ được đặt nhiều nhất */}
          <div className="dashboard-card">
            <h4>Bác sĩ được đặt lịch nhiều nhất</h4>
            <div className="dashboard-highlight">
              <FaUserMd size={40} className="highlight-icon" />
              <div>
                <strong>{mostBookedDoctor ? mostBookedDoctor.doctorName : "Đang tải..."}</strong>
                <p>{mostBookedDoctor ? `${mostBookedDoctor.appointmentCount} lượt đặt` : ""}</p>
              </div>
            </div>
          </div>

          {/* Danh sách bác sĩ */}
          <div className="dashboard-card hoverable" onClick={() => navigate("/Dsbacsi")}>
            <h4>Danh sách bác sĩ</h4>
            <div className="dashboard-highlight">
              <FaListUl size={40} className="highlight-icon" />
              <div>
                <strong>Xem danh sách</strong>
                <p>Nhấn để chuyển trang</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bảng thống kê */}
        <div className="dashboard-table">
          <h3>Top 5 bác sĩ có nhiều lượt đặt hẹn nhất</h3>
          <table>
            <thead>
              <tr>
                <th>STT</th>
                <th>Tên bác sĩ</th>
                <th>Số lượt đặt</th>
              </tr>
            </thead>
            <tbody>
              {topDoctors.length > 0 ? (
                topDoctors.map((doctor, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{doctor.doctorName}</td>
                    <td>{doctor.appointmentCount}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">Đang tải dữ liệu...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default QuanliBS;
