import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bar, Pie, Line } from "react-chartjs-2";
import '../assets/css/admin.css';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [barData, setBarData] = useState(null);
  const [pieData, setPieData] = useState(null);
  const [lineData, setLineData] = useState(null);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    newPatients: 0,
    topDoctor: 0,
    totalRevenue: 0,
    appointmentGrowth: 0,
    patientGrowth: 0,
    doctorGrowth: 0,
    newAppointmentsThisYear: 0,
    newPatientsThisYear: 0,
    newDoctorAppointmentsThisYear: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dữ liệu từ API
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch dữ liệu cho Bar chart (Lịch hẹn theo tháng)
        const barResponse = await fetch("/api/appointments/monthly", {
          credentials: 'include', // Gửi cookie chứa token
        });
        if (barResponse.status === 401 || barResponse.status === 403) {
          navigate('/login'); // Chuyển hướng đến trang đăng nhập nếu không được xác thực
          return;
        }
        if (!barResponse.ok) {
          throw new Error("Không thể lấy dữ liệu lịch hẹn theo tháng");
        }
        const barJson = await barResponse.json();
        setBarData({
          labels: barJson.labels || ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [
            {
              label: "Lịch hẹn",
              backgroundColor: "#3b82f6",
              borderRadius: 6,
              data: barJson.data || [0, 0, 0, 0, 0, 0],
            },
          ],
        });

        // Fetch dữ liệu cho Pie chart (Lịch hẹn theo khoa)
        const pieResponse = await fetch("/api/departments", {
          credentials: 'include',
        });
        if (pieResponse.status === 401 || pieResponse.status === 403) {
          navigate('/login');
          return;
        }
        if (!pieResponse.ok) {
          throw new Error("Không thể lấy dữ liệu theo khoa");
        }
        const pieJson = await pieResponse.json();
        setPieData({
          labels: pieJson.labels || ["Nội khoa", "Ngoại khoa", "Răng hàm mặt", "Da liễu"],
          datasets: [
            {
              label: "Khoa",
              data: pieJson.data || [0, 0, 0, 0],
              backgroundColor: ["#6366f1", "#10b981", "#f59e0b", "#ef4444"],
            },
          ],
        });

        // Fetch dữ liệu cho Line chart (Lịch hẹn theo tuần)
        const lineResponse = await fetch("/api/appointments/weekly", {
          credentials: 'include',
        });
        if (lineResponse.status === 401 || lineResponse.status === 403) {
          navigate('/login');
          return;
        }
        if (!lineResponse.ok) {
          throw new Error("Không thể lấy dữ liệu lịch hẹn theo tuần");
        }
        const lineJson = await lineResponse.json();
        setLineData({
          labels: lineJson.labels || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [
            {
              label: "Lịch hẹn tuần",
              data: lineJson.data || [0, 0, 0, 0, 0, 0, 0],
              borderColor: "#3b82f6",
              backgroundColor: "#93c5fd",
              tension: 0.4,
              fill: true,
            },
          ],
        });

        // Fetch dữ liệu thống kê
        const statsResponse = await fetch("/api/stats", {
          credentials: 'include',
        });
        if (statsResponse.status === 401 || statsResponse.status === 403) {
          navigate('/login');
          return;
        }
        if (!statsResponse.ok) {
          throw new Error("Không thể lấy dữ liệu thống kê");
        }
        const statsJson = await statsResponse.json();
        setStats({
          totalAppointments: statsJson.totalAppointments || 0,
          newPatients: statsJson.newPatients || 0,
          topDoctor: statsJson.topDoctor || 0,
          totalRevenue: statsJson.totalRevenue || 0,
          appointmentGrowth: statsJson.appointmentGrowth || 0,
          patientGrowth: statsJson.patientGrowth || 0,
          doctorGrowth: statsJson.doctorGrowth || 0,
          newAppointmentsThisYear: statsJson.newAppointmentsThisYear || 0,
          newPatientsThisYear: statsJson.newPatientsThisYear || 0,
          newDoctorAppointmentsThisYear: statsJson.newDoctorAppointmentsThisYear || 0,
        });

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        ticks: {
          font: { size: 8 },
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          font: { size: 10 },
        },
      },
    },
  };

  if (loading) {
    return <div className="p-10 text-center">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="p-10 bg-gray-50 min-h-screen font-sans">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Thống kê lịch hẹn</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Tổng lịch hẹn */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-sm text-gray-500 font-medium mb-1">Tổng lịch hẹn</h4>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-800">{stats.totalAppointments.toLocaleString()}</p>
            <span className="text-blue-600 bg-blue-100 text-sm font-semibold px-2 py-1 rounded flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              {stats.appointmentGrowth}%
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Bạn có thêm <span className="text-blue-600 font-medium">{stats.newAppointmentsThisYear.toLocaleString()} lịch hẹn</span> năm nay
          </p>
        </div>

        {/* Bệnh nhân mới */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-sm text-gray-500 font-medium mb-1">Bệnh nhân mới</h4>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-800">{stats.newPatients.toLocaleString()}</p>
            <span className="text-green-600 bg-green-100 text-sm font-semibold px-2 py-1 rounded flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              {stats.patientGrowth}%
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Bạn có thêm <span className="text-green-600 font-medium">{stats.newPatientsThisYear.toLocaleString()} bệnh nhân</span> năm nay
          </p>
        </div>

        {/* Bác sĩ hot nhất */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-sm text-gray-500 font-medium mb-1">Bác sĩ hot nhất</h4>
          <div className="flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-800">{stats.topDoctor.toLocaleString()}</p>
            <span className="text-orange-600 bg-orange-100 text-sm font-semibold px-2 py-1 rounded flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              {stats.doctorGrowth}%
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Bạn có thêm <span className="text-orange-600 font-medium">{stats.newDoctorAppointmentsThisYear.toLocaleString()} lịch hẹn</span> năm nay
          </p>
        </div>
      </div>

      {/* Section: Bar chart + Line + Pie side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Lịch hẹn theo tháng</h3>
          <div style={{ height: "150px", width: "100%" }}>
            {barData && <Bar data={barData} options={barOptions} />}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md h-full">
          <h3 className="text-lg font-semibold mb-4">Thống kê lịch hẹn trong tuần và theo khoa</h3>
          <div className="chart-wrapper" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="chart-box" style={{ width: "300px", height: "200px" }}>
              {lineData && <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />}
            </div>
            <div className="chart-box" style={{ width: "300px", height: "300px" }}>
              {pieData && <Pie data={pieData} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;