import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from "../Navbar";
import axios from 'axios';
import "../assets/css/doctors.css"; // CSS cũ

const Dsbacsi = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const doctorsPerPage = 9;

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/hosocanhan");
      setDoctors(res.data);
    } catch (error) {
      console.error("Lỗi khi tải danh sách bác sĩ:", error);
    }
  };

  const handleEditClick = (id) => {
    navigate(`/edit-doctor/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xoá bác sĩ này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/hosocanhan/${id}`);
        alert("🗑 Đã xoá bác sĩ thành công!");
        fetchDoctors();
      } catch (error) {
        console.error("Lỗi khi xoá bác sĩ:", error);
        alert("❌ Xoá thất bại!");
      }
    }
  };

  // Xử lý phân trang
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = doctors.slice(indexOfFirstDoctor, indexOfLastDoctor);
  const totalPages = Math.ceil(doctors.length / doctorsPerPage);

  return (
    <div>
      <Navbar />
      <section className="doctor-list-container">
        <h2>DANH SÁCH BÁC SĨ</h2>
        <div className="doctor-list">
          {currentDoctors.map((doctor) => (
            <div
              key={doctor.Id}
              className="doctor-card group relative"
              style={{ cursor: "pointer" }}
            >
              <img
                src={`http://localhost:5000/${doctor.Hinhanh}`}
                alt={doctor.Hoten}
                className="doctor-image"
              />
              <div className="doctor-detailss">
              <h4>{doctor.Hoten}</h4>
              <div className="doctor-info-row">
                <p>Chuyên khoa: {doctor.Chuyenkhoa}</p>
                <p>Giá khám: {doctor.price}đ</p>
              </div>
            </div>


              <div className="doctor-actions">
                <button className="edit-btn" onClick={() => handleEditClick(doctor.Id)}>✏️</button>
                <button className="delete-btn" onClick={() => handleDelete(doctor.Id)}>🗑</button>
              </div>
            </div>
          ))}
        </div>

        {/* Phân trang */}
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dsbacsi;
