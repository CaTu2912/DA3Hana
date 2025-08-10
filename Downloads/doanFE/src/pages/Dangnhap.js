import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/Dangnhap.css";
import banner from "../assets/img/bacsi/banner.jpg";

const Dangnhap = () => {
  const [tendn, setTendn] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ tendn: "", password: "", general: "" });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    let isValid = true;
    const newErrors = { tendn: "", password: "", general: "" };

    if (!tendn) {
      newErrors.tendn = "Tên đăng nhập không được để trống.";
      isValid = false;
    } else if (tendn.length < 3) {
      newErrors.tendn = "Tên đăng nhập phải có ít nhất 3 ký tự.";
      isValid = false;
    }

    if (!password) {
      newErrors.password = "Mật khẩu không được để trống.";
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (field, value) => {
    if (field === "tendn") setTendn(value);
    if (field === "password") setPassword(value);
    if (errors[field]) setErrors({ ...errors, [field]: "" });
  };

  // Đăng nhập bác sĩ / hỗ trợ viên / admin
  const loginDoctor = async () => {
    const response = await fetch("http://localhost:5000/api/login-doctor/doctor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ TenDN: tendn, Matkhau: password }),
    });

    const data = await response.json();
    console.log("Response login-doctor:", data);

    if (response.ok && data.doctor) {
    const role = (data.doctor.QuyenTK || "doctor").toLowerCase();

      localStorage.setItem("username", data.doctor.TenDN);
      localStorage.setItem("role", role);
      localStorage.setItem("token", data.token);

      console.log("Role xác định:", role);
      console.log("Token:", data.token);

      if (role === "doctor") return navigate("/Bacsi");
      if (role === "support") return navigate("/hotrovien");
      if (role === "admin") return navigate("/Thongke");

      setErrors((prev) => ({
        ...prev,
        general: "Tài khoản không có quyền truy cập.",
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        general: data.message || "Sai tài khoản hoặc mật khẩu.",
      }));
    }
  };

  // Đăng nhập người dùng
  const loginUser = async () => {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ TenDN: tendn, Matkhau: password }),
    });

    const data = await response.json();
    console.log("Response login-user:", data);

    if (response.ok && data.user) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.user.TenDN);
      return navigate("/");
    } else {
      setErrors((prev) => ({
        ...prev,
        general: data.message || "Sai tài khoản hoặc mật khẩu.",
      }));
    }
  };

  const handleLogin = async () => {
    setErrors((prev) => ({ ...prev, general: "" }));
    setIsLoading(true);

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      const lowerTendn = tendn.toLowerCase();
      if (
        lowerTendn.startsWith("bs") ||
        lowerTendn.startsWith("support") ||
        lowerTendn === "admin"
      ) {
        await loginDoctor();
      } else {
        await loginUser();
      }
    } catch (error) {
      console.error("Lỗi đăng nhập:", error);
      setErrors((prev) => ({
        ...prev,
        general: "Không thể kết nối tới máy chủ.",
      }));
    }

    setIsLoading(false);
  };

  return (
    <div className="login-container">
      <img src={banner} alt="Hình ảnh bác sĩ" />
      <div className="loginn-box">
        <h2>ĐĂNG NHẬP</h2>
        {errors.general && <p className="text-red-500">{errors.general}</p>}

        <div className="input-group">
          <label>Tên đăng nhập</label>
          <input
            type="text"
            placeholder="Nhập tên đăng nhập"
            value={tendn}
            onChange={(e) => handleInputChange("tendn", e.target.value)}
            disabled={isLoading}
          />
          {errors.tendn && <p className="text-red-500 text-sm">{errors.tendn}</p>}
        </div>

        <div className="input-group">
          <label>Mật khẩu</label>
          <input
            type="password"
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            disabled={isLoading}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>

        <button className="login-btn" onClick={handleLogin} disabled={isLoading}>
          {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>

        <div className="login-link">
          <a href="/Quenmatkhau">Quên mật khẩu</a>
        </div>
      </div>
    </div>
  );
};

export default Dangnhap;
