import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../assets/css/DangKy.css";
import banner from "../assets/img/bacsi/banner.jpg";

const Dangki = () => {
  const [formData, setFormData] = useState({
    TenDN: "",
    Sdt: "",
    Email: "",
    Matkhau: "",
    Gioitinh: "Nam",
  });
  const [errors, setErrors] = useState({
    TenDN: "",
    Sdt: "",
    Email: "",
    Matkhau: "",
    general: "",
  });
  const navigate = useNavigate();

  // Client-side validation functions
  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      TenDN: "",
      Sdt: "",
      Email: "",
      Matkhau: "",
      general: "",
    };

    // Validate TenDN
    if (!formData.TenDN) {
      newErrors.TenDN = "Tên đăng nhập không được để trống.";
      isValid = false;
    } else if (formData.TenDN.length < 3) {
      newErrors.TenDN = "Tên đăng nhập phải có ít nhất 3 ký tự.";
      isValid = false;
    }

    // Validate Sdt
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.Sdt) {
      newErrors.Sdt = "Số điện thoại không được để trống.";
      isValid = false;
    } else if (!phoneRegex.test(formData.Sdt)) {
      newErrors.Sdt = "Số điện thoại phải là 10 chữ số.";
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.Email) {
      newErrors.Email = "Email không được để trống.";
      isValid = false;
    } else if (!emailRegex.test(formData.Email)) {
      newErrors.Email = "Email không hợp lệ.";
      isValid = false;
    }

    // Validate Matkhau
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!formData.Matkhau) {
      newErrors.Matkhau = "Mật khẩu không được để trống.";
      isValid = false;
    } else if (!passwordRegex.test(formData.Matkhau)) {
      newErrors.Matkhau = "Mật khẩu phải có ít nhất 6 ký tự, bao gồm chữ và số.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleRegister = async () => {
    // Clear previous general error
    setErrors((prev) => ({ ...prev, general: "" }));

    // Validate form
    if (!validateForm()) {
      return;
    }

    const requestBody = {
      TenDN: formData.TenDN,
      Sdt: formData.Sdt,
      Email: formData.Email,
      Matkhau: formData.Matkhau,
      Gioitinh: formData.Gioitinh,
    };
    console.log("Dữ liệu gửi đi:", JSON.stringify(requestBody, null, 2));

    try {
      const response = await axios.post("http://127.0.0.1:5000/api/auth/register", requestBody);
      console.log("Phản hồi từ server:", JSON.stringify(response.data, null, 2));
      alert(response.data.message); // "Vui lòng kiểm tra email để xác nhận tài khoản."
      navigate("/dangnhap");
    } catch (error) {
      console.error("Lỗi từ server:", JSON.stringify(error.response?.data, null, 2));
      const serverError = error.response?.data?.message;
      if (serverError === "Email hoặc Tên đăng nhập đã tồn tại") {
        setErrors((prev) => ({
          ...prev,
          general: "Tên đăng nhập hoặc Email đã được sử dụng. Vui lòng thử lại.",
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          general: serverError || "Có lỗi xảy ra, vui lòng thử lại.",
        }));
      }
    }
  };

  // Clear specific field error when user starts typing
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  return (
    <div className="register-container">
      <img src={banner} alt="Hình ảnh bác sĩ" />
      <div className="register-box">
        <h2>ĐĂNG KÝ</h2>
        {errors.general && <p className="text-red-500">{errors.general}</p>}
        <div className="input-group">
          <label>Tên đăng nhập</label>
          <input
            type="text"
            placeholder="Nhập tên đăng nhập"
            value={formData.TenDN}
            onChange={(e) => handleInputChange("TenDN", e.target.value)}
          />
          {errors.TenDN && <p className="text-red-500 text-sm">{errors.TenDN}</p>}
        </div>
        <div className="input-group">
          <label>Số điện thoại</label>
          <input
            type="text"
            placeholder="Nhập số điện thoại"
            value={formData.Sdt}
            onChange={(e) => handleInputChange("Sdt", e.target.value)}
          />
          {errors.Sdt && <p className="text-red-500 text-sm">{errors.Sdt}</p>}
        </div>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Nhập email"
            value={formData.Email}
            onChange={(e) => handleInputChange("Email", e.target.value)}
          />
          {errors.Email && <p className="text-red-500 text-sm">{errors.Email}</p>}
        </div>
        <div className="input-group">
          <label>Mật khẩu</label>
          <input
            type="password"
            placeholder="Nhập mật khẩu"
            value={formData.Matkhau}
            onChange={(e) => handleInputChange("Matkhau", e.target.value)}
          />
          {errors.Matkhau && <p className="text-red-500 text-sm">{errors.Matkhau}</p>}
        </div>
        <div className="input-group">
          <label>Giới tính</label>
          <select
            value={formData.Gioitinh}
            onChange={(e) => handleInputChange("Gioitinh", e.target.value)}
          >
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
            <option value="Khác">Khác</option>
          </select>
        </div>
        <button className="register-btn" onClick={handleRegister}>
          Đăng ký
        </button>
        <div className="login-link">
          <span>Đã có tài khoản?</span>
          <a href="/dangnhap">Đăng nhập</a>
        </div>
      </div>
    </div>
  );
};

export default Dangki;