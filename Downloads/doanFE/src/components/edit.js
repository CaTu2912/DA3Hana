import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../admin/Sidebar";
import "../assets/css/sualichhen.css";

const EditAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    nationality: "",
    province: "",
    city: "",
    address: "",
    reason: "",
    time: "",
    date: "",
    doctorName: "",
    examName: "",
    price: ""
  });

  // 🔄 Lấy dữ liệu từ API
useEffect(() => {
  axios
    .get(`http://localhost:5000/api/lichhen/${id}`)
    .then((res) => {
      setFormData(res.data); // res.data chính là object lịch hẹn
    })
    .catch((err) => {
      console.error("Lỗi khi lấy lịch hẹn:", err);
    });
}, [id]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/api/lichhen/${id}`, formData)
      .then(() => {
        alert("Cập nhật thành công!");
        navigate("/lichhen-list");
      })
      .catch((err) => {
        alert("Cập nhật thất bại.");
        console.error(err);
      });
  };

  return (
    <div className="container-edit">
      <Sidebar />
      <div className="content-edit">
        <h2 className="title-edit">SỬA THÔNG TIN LỊCH HẸN</h2>
        <form className="form-edit" onSubmit={handleSubmit}>
          {/* Họ tên, SĐT, Email */}
          <div className="row-edit">
            <div className="form-group-edit">
              <label>Họ tên:</label>
              <input name="fullName" value={formData.fullName} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>SĐT:</label>
              <input name="phone" value={formData.phone} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>Email:</label>
              <input name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>

          {/* Ngày sinh, Quốc tịch */}
          <div className="row-edit">
            <div className="form-group-edit">
              <label>Ngày sinh:</label>
              <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />
            </div>
            {/* <div className="form-group-edit">
              <label>Quốc tịch:</label>
              <input name="nationality" value={formData.nationality} onChange={handleChange} />
            </div> */}
            <div className="form-group-edit">
              <label>Thành phố:</label>
              <input name="city" value={formData.city} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>Địa chỉ:</label>
              <input name="address" value={formData.address} onChange={handleChange} />
            </div>
          </div>

          {/* Tỉnh, Thành phố, Địa chỉ */}
          <div className="row-edit">
            {/* <div className="form-group-edit">
              <label>Tỉnh:</label>
              <input name="province" value={formData.province} onChange={handleChange} />
            </div> */}
            
          </div>

          {/* Thời gian khám */}
          <div className="row-edit">
            <div className="form-group-edit">
              <label>Ngày khám:</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>Giờ khám:</label>
              <input name="time" value={formData.time} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>Bác sĩ:</label>
              <input name="doctorName" value={formData.doctorName} onChange={handleChange} />
            </div>
          </div>

          {/* Gói dịch vụ */}
          <div className="row-edit">
            <div className="form-group-edit">
              <label>Tên gói dịch vụ:</label>
              <input name="examName" value={formData.examName} onChange={handleChange} />
            </div>
            <div className="form-group-edit">
              <label>Giá:</label>
              <input type="number" name="price" value={formData.price} onChange={handleChange} />
            </div>
          </div>

          {/* Lý do khám */}
          <div className="form-group-edit full-width">
            <label>Lý do khám:</label>
            <textarea name="reason" value={formData.reason} onChange={handleChange} rows="3" />
          </div>

          <button type="submit" className="btn-edit">Cập nhật</button>
        </form>
      </div>
    </div>
  );
};

export default EditAppointment;
