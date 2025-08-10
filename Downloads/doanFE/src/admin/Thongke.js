import React, { useEffect, useState } from "react";
import Sidebar from "../admin/Sidebar";
import { FaUserMd, FaUsers } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import axios from "axios";
import "../assets/css/Dashboard.css";

const Thongke = () => {
  const [topDoctors, setTopDoctors] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [monthlyPatients, setMonthlyPatients] = useState(0);

  useEffect(() => {
    fetchTopDoctors();
    fetchRevenue();
    fetchMonthlyPatients();
  }, []);

  const fetchTopDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lichhen/top-doctors");
      setTopDoctors(res.data.slice(0, 5)); // Top 5
    } catch (error) {
      console.error("Lỗi lấy top bác sĩ:", error);
    }
  };

  const fetchRevenue = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/lichhen//revenue-by-quarter");
      setRevenueData(res.data);
    } catch (error) {
      console.error("Lỗi lấy doanh thu:", error);
    }
  };

const fetchMonthlyPatients = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/lichhen/monthly-patient-count");

    const totalPatients = res.data.reduce((sum, item) => sum + item.count, 0);

    setMonthlyPatients(totalPatients);
  } catch (error) {
    console.error("Lỗi lấy số bệnh nhân:", error);
  }
};


  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div className="dashboard-container">
        <h2 className="dashboard-title">THỐNG KÊ TOÀN HỆ THỐNG</h2>

        <div className="dashboard-stats">
          <div className="dashboard-card">
            <h4>Doanh thu theo quý</h4>
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={revenueData}>
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#4caf50" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="dashboard-card">
            <h4>Bác sĩ được đặt lịch nhiều nhất</h4>
            <div className="dashboard-highlight">
              <FaUserMd size={40} className="highlight-icon" />
              <div>
                <strong>{topDoctors[0]?.doctorName || "Đang tải..."}</strong>
                <p>{topDoctors[0]?.appointmentCount || 0} lượt đặt</p>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
            <h4>Số bệnh nhân trong tháng</h4>
            <div className="dashboard-highlight">
              <FaUsers size={40} className="highlight-icon" />
              <div>
                <strong>{monthlyPatients}</strong>
                <p>bệnh nhân</p>
              </div>
            </div>
          </div>
        </div>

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
              {topDoctors.map((doctor, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{doctor.doctorName}</td>
                  <td>{doctor.appointmentCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Thongke;
