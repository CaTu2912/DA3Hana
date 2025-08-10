import React, { useEffect, useState } from "react";
import Sidebar from "../admin/Sidebar";
import { FaPlusCircle, FaListAlt, FaHospital } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";
import "../assets/css/Dashboard.css";

const QuanliCK = () => {
  const [specialtyStats, setSpecialtyStats] = useState([]);
  const [topChuyenkhoa, setTopChuyenkhoa] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/hosocanhan");
        const doctors = res.data;

        // Đếm số bác sĩ theo chuyên khoa
        const counts = {};
        doctors.forEach((doc) => {
          const ck = doc.Chuyenkhoa || "Chưa xác định";
          counts[ck] = (counts[ck] || 0) + 1;
        });

        // Chuyển thành mảng để hiển thị biểu đồ
        const statsArray = Object.keys(counts).map((key) => ({
          name: key,
          doctors: counts[key],
        }));

        setSpecialtyStats(statsArray);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu bác sĩ:", error);
      }
    };

 const fetchTopChuyenkhoa = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/lichhen/top-chuyenkhoa");
    setTopChuyenkhoa(res.data);
  } catch (error) {
    console.error("Lỗi khi lấy chuyên khoa đặt nhiều nhất:", error);
  }
};


    fetchDoctors();
    fetchTopChuyenkhoa();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div className="dashboard-container">
        <h2 className="dashboard-title">QUẢN LÝ CHUYÊN KHOA</h2>

        {/* Section thông tin chính */}
        <div className="dashboard-stats">
          <div
            className="dashboard-card"
            onClick={() => (window.location.href = "/Themchuyenkhoa")}
            style={{ cursor: "pointer" }}
          >
            <h4>Thêm chuyên khoa</h4>
            <div className="dashboard-highlight">
              <FaPlusCircle size={40} className="highlight-icon" />
              <div>
                <strong>+ Thêm mới</strong>
                <p>chuyên khoa</p>
              </div>
            </div>
          </div>

          <div className="dashboard-card">
  <h4>Chuyên khoa đặt lịch nhiều nhất</h4>
  <div className="dashboard-highlight">
    <FaHospital size={40} className="highlight-icon" />
    <div>
      <strong>
        {topChuyenkhoa?.chuyenKhoa || "Đang tải..."}
      </strong>
      <p>
        {topChuyenkhoa?.totalAppointments
          ? `${topChuyenkhoa.totalAppointments} lượt đặt`
          : ""}
      </p>
    </div>
  </div>
</div>


          <div
            className="dashboard-card"
            onClick={() => (window.location.href = "/chuyenkhoa")}
            style={{ cursor: "pointer" }}
          >
            <h4>Danh sách chuyên khoa</h4>
            <div className="dashboard-highlight">
              <FaListAlt size={40} className="highlight-icon" />
              <div>
                <strong>Xem tất cả</strong>
                <p>chuyên khoa</p>
              </div>
            </div>
          </div>
        </div>

        {/* Biểu đồ số lượng bác sĩ theo chuyên khoa */}
        <div className="dashboard-table">
          <h3>Thống kê số lượng bác sĩ theo từng chuyên khoa</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={specialtyStats}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="doctors" fill="#45c3d2" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default QuanliCK;
