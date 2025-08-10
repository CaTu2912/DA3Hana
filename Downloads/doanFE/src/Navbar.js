import React, { useState } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "../src/assets/css/Navbar.css";
import Logo from './assets/img/Loggo.jpg'; // điều chỉnh đường dẫn nếu khác

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("doctorName");
    alert("Bạn đã đăng xuất thành công.");
    navigate("/Dangnhap");
  };

  const goBack = () => {
    navigate(-1); // Quay lại trang trước
  };

  return (
    <nav className="navbar">
 <div className="navbar-left" onClick={goBack} style={{ cursor: "pointer" }}>
  <img src={Logo} alt="Logo" className="logo-image" />
  
  <div className="navbar-text">
    <h4>Care Now</h4>
    <p>Nơi chăm sóc sức khỏe cho bạn</p>
  </div>
</div>

      <div className={`navbar-center ${isOpen ? "open" : ""}`}>
        <ul className="nav-links">
          <li><Link to="/">Trang chủ</Link></li>
          <li><Link to="/chuyenkhoa">Chuyên khoa</Link><p>Tìm bác sĩ theo chuyên khoa</p></li>
          <li><Link to="/DoctorList">Bác sĩ</Link><p>Chọn bác sĩ giỏi</p></li>
          {!isLoggedIn && <li><Link to="/Dangki">👤 Đăng ký</Link></li>}
          {isLoggedIn && <li><Link to="/Lichsuhen">🗓️ Lịch sử</Link></li>}
        </ul>
      </div>

      <div className="navbar-right">
        {isLoggedIn && (
          <div className="logout-icon" onClick={handleLogout} title="Đăng xuất">
            <FaSignOutAlt size={20} color="#6f42c1" />
          </div>
        )}
        <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>☰</div>
      </div>
    </nav>
  );
};

export default Navbar;
