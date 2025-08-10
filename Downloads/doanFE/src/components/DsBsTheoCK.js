import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from "../Navbar";
import "../assets/css/doctors.css";
import { Link } from "react-router-dom";

const DsBsTheoCK = () => {
  const { ten } = useParams(); // 👉 Lấy tên chuyên khoa từ URL
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/hosocanhan');
        const filtered = response.data.filter(doc => 
          doc.Chuyenkhoa.toLowerCase().replace(/\s/g, '') === ten.toLowerCase()
        );
        setDoctors(filtered);
      } catch (error) {
        console.error('Lỗi khi tải danh sách bác sĩ:', error);
      }
    };

    fetchDoctors();
  }, [ten]);

  return (
    <div>
      <Navbar />
      <h2 style={{ textAlign: 'center' }}>Bác sĩ chuyên khoa: {ten} </h2>
      <div className="doctor-list">
        {doctors.map((doctor) => (
    <Link
      key={doctor.Id}
      to={`/doctor/${doctor.Id}`}
      className="specialty-card-c"
    >
      <img src={`http://localhost:5000/${doctor.Hinhanh}`} alt={doctor.Hoten} />
      <p>{doctor.Hoten}</p>
      <p className="text-sm text-gray-500">{doctor.Trinhdo}</p>
    </Link>
))}
      </div>
    </div>
  );
};

export default DsBsTheoCK;
