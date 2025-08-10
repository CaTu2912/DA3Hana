import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from "../Navbar";
import axios from 'axios';
import "../assets/css/doctors.css";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/hosocanhan');
        setDoctors(response.data);
      } catch (error) {
        console.error('Lỗi khi lấy danh sách bác sĩ:', error);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div>     
      <section className="doctor-list-container">
        <Navbar />
        <h2>BÁC SĨ NỔI BẬC</h2>
        <div className="doctor-list">
          {doctors.map((doctor, index) => (
            <Link key={index} to={`/doctor/${doctor.Id}`} className="doctor-link">
              <div className="doctor-card">
                <img
                  src={`http://localhost:5000/${doctor.Hinhanh}`}
                  alt={doctor.Hoten}
                  className="doctor-image"
                />
                <div className="doctor-detailss">
                  <h3>{doctor.Hoten}</h3>
                  <p>{doctor.Chuyenkhoa}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DoctorList;  