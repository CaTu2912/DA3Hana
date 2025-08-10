import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/Quenmatkhau.css";
import banner from "../assets/img/bacsi/banner.jpg";

const QuenMatKhau = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Vui lòng nhập email.");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:5000/api/auth/forgot-password", {
        Email: email,
      });
      setMessage(response.data.message || "Vui lòng kiểm tra email để đặt lại mật khẩu!");
      setError("");
      setTimeout(() => navigate("/resetpassword"), 3000); 
    } catch (error) {
      console.error("Lỗi từ server:", JSON.stringify(error.response?.data, null, 2));
      setError(error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại.");
      setMessage("");
    }
  };

  return (
    <div className="forgot-password-container">
      <img src={banner} alt="Hình ảnh bác sĩ" />
      <div className="forgot-password-box">
        <h2>QUÊN MẬT KHẨU</h2>
        {message && <p className="text-green-500">{message}</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Nhập email của bạn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="forgot-password-btn" onClick={handleForgotPassword}>
          Gửi yêu cầu
        </button>

        <div className="login-link">
          <span>Quay lại </span>
          <a href="/dangnhap">Đăng nhập</a>
        </div>
      </div>
    </div>
  );
};

export default QuenMatKhau;