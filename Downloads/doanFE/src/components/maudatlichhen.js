import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from "../Navbar";
import '../assets/css/maulichhen.css';

const Maulichhen = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const selectedTime = searchParams.get('time');
  const examName = searchParams.get('name');
  const examPrice = searchParams.get('price');

  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    city: '',
    reason: '',
  });

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/hosocanhan/${id}`)
        .then((res) => setDoctor(res.data))
        .catch((err) => console.error(err));
    } // Ẩn query string sau khi đã lấy giá trị xong
  window.history.replaceState(null, '', `/maulichhen/${id}`);
}, [id]);
  

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      alert('Vui lòng chọn ngày khám và khung giờ!');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert("Bạn cần đăng nhập để đặt lịch khám.");
      navigate('/Dangnhap');
      return;
    }

    const dataToSend = {
      ...formData,
      date: selectedDate,
      time: selectedTime,
      doctorId: doctor?._id || null,
      doctorName: doctor?.Hoten || null,
      examName: examName || null,
      price: doctor?.price || examPrice || 0,
    };

    axios.post('http://localhost:5000/api/lichhen', dataToSend, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    })
      .then(() => {
        const info = dataToSend.examName || `Lịch khám với bác sĩ ${dataToSend.doctorName}`;
        navigate(`/PaymentPage?amount=${dataToSend.price}&orderInfo=${encodeURIComponent(info)}`);
      })
      .catch((err) => {
        console.error(err);
        alert('Đặt lịch thất bại. Vui lòng thử lại.');
      });
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2 className="form-title">
          {doctor ? `ĐẶT LỊCH KHÁM VỚI BÁC SĨ ${doctor.Hoten}` : `ĐẶT LỊCH DỊCH VỤ - ${examName}`}
        </h2>
        <div className="info-section">
          <p><strong>⏰ Khung giờ:</strong> {selectedTime || 'Chưa chọn'}</p>
          <p><strong>📅 Ngày khám:</strong> {selectedDate || 'Chưa chọn'}</p>
          <p><strong>💰 Giá:</strong> {doctor?.price || examPrice}đ</p>
        </div>

        <div className="form-grid">
            {/* Cột trái */}
         <div className="form-column">
          <label className="input-label">Ngày khám</label>
          <input type="date" className="full-width" onChange={(e) => setSelectedDate(e.target.value)} />
          <label className="input-label">Họ và tên</label>
          <input type="text" name="fullName" placeholder="Họ và tên" onChange={handleChange} />
          <label className="input-label">Số điện thoại</label>
          <input type="text" name="phone" placeholder="Số điện thoại" onChange={handleChange} />
        </div>
          {/* Cột phải */}
        <div className="form-column">
          <label className="input-label">Địa chỉ</label>
          <input type="text" name="address" onChange={handleChange} />
         <label className="input-label">Ngày sinh</label>
          <input type="date" name="dateOfBirth" onChange={handleChange} />
          <label className="input-label">Giới tính</label>
          <select name="gender" onChange={handleChange}>
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
          </div>
          <label className="input-label">Lý do khám</label>
          <input type="text" name="reason" className="full-width" onChange={handleChange} />
        </div>

        <button className="submit-button" onClick={handleSubmit}>
          Xác nhận đặt lịch
        </button>
      </div>
    </>
  );
};

export default Maulichhen;  