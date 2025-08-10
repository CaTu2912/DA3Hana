import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaChartBar,
  FaUserMd,
  FaClinicMedical,
  FaHistory,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaHeadset,
  FaUserClock,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { Collapse } from "react-collapse";
import "../assets/css/Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [openSubMenu, setOpenSubMenu] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate(); // ✅ Dùng để điều hướng sau khi logout

  // Toggle theme dark/light
  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  // ✅ Xử lý đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("doctorToken");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userInfo");
    navigate("/Dangnhap");
  };

  return (
    <div className={`sidebar-container ${isOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
      <div className="sidebar-top">
        <div className="sidebar-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
          <FaBars />
        </div>
        {isOpen && (
          <div className="theme-toggle-btn" onClick={toggleTheme}>
            {isDark ? <FaSun /> : <FaMoon />}
          </div>
        )}
      </div>

      <ul className="sidebar-menu">
        <li className="sidebar-menu-item">
          <Link to="/" className="sidebar-link">
            <MdDashboard className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Dashboard</span>}
          </Link>
        </li>

        <li className="sidebar-menu-item">
          <Link to="/QuanliBS" className="sidebar-link">
            <FaUserMd className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Quản lý bác sĩ</span>}
          </Link>
        </li>

        <li className="sidebar-menu-item">
          <Link to="/QuanliCK" className="sidebar-link">
            <FaClinicMedical className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Quản lý chuyên khoa</span>}
          </Link>
        </li>

        <li className="sidebar-menu-item" onClick={() => setOpenSubMenu(!openSubMenu)}>
          <div className="sidebar-link">
            <FaChartBar className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Thống kê</span>}
          </div>
        </li>

        <Collapse isOpened={openSubMenu}>
          <ul className={`sidebar-submenu ${!isOpen ? "submenu-hidden" : ""}`}>
            <li className="sidebar-submenu-item">Bệnh nhân theo chuyên khoa</li>
            <li className="sidebar-submenu-item">Bệnh nhân theo chuyên ngành</li>
            <li className="sidebar-submenu-item">Bệnh nhân theo bác sĩ</li>
            <li className="sidebar-submenu-item">Doanh thu tháng</li>
            <li className="sidebar-submenu-item">Doanh thu quý</li>
            <li className="sidebar-submenu-item">Doanh thu năm</li>
          </ul>
        </Collapse>

        <li className="sidebar-menu-item">
          <Link to="/Hotrovien" className="sidebar-link">
            <FaHeadset className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Hỗ trợ viên</span>}
          </Link>
        </li>

        <li className="sidebar-menu-item">
          <Link to="/Bacsi" className="sidebar-link">
            <FaUserClock className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Lịch hẹn của bác sĩ</span>}
          </Link>
        </li>

        <li className="sidebar-menu-item">
          <Link to="/lichsuhenls" className="sidebar-link">
            <FaHistory className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Lịch sử lịch hẹn</span>}
          </Link>
        </li>

        <li
          className="sidebar-menu-item"
          onClick={handleLogout}
          style={{ cursor: "pointer" }}
        >
          <div className="sidebar-link">
            <FaSignOutAlt className="sidebar-icon" />
            {isOpen && <span className="sidebar-label">Đăng xuất</span>}
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
