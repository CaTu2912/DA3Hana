



import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/bacsi/ntthanh.jpg';

const Sxh1 = () => {
  const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate(); 
  const [pendingLink, setPendingLink] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const availableSlots = [
    "8:00 - 9:30",
    "9:30 - 11:00",
    "13:30 - 15:00",
    "15:00 - 16:300"
  ];

const handleSlotClick = (time) => {
  const token = localStorage.getItem('token');
  const name = encodeURIComponent("Bác sĩ Chuyên khoa I Lê Thị Hiền");
  const price = 600000;

  const link = `/maulichhen?time=${encodeURIComponent(time)}&name=${name}&price=${price}`;

  if (!token) {
    setPendingLink(link);
    setSelectedTime(time);
    setShowModal(true);
  } else {
    navigate(link);
  }
};

  const handleLogin = () => {
    setShowModal(false);
    if (pendingLink) {
      window.location.href = pendingLink;
    } else {
      window.location.href = '/Dangnhap';
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setPendingLink(null);
  };

  return (
    <>
      <Navbar />
      <div className="sxhh-container">
        <div className="sxhh-header">
  <div className="doctorr-avatar">
    <img src={gxh} alt="Trồng răng sứ " />
  </div>
  <div className="doctor-info">
    <h1>Bác sĩ Chuyên khoa I Lê Thị Hiền</h1>
    <p>Bác sĩ có thế mạnh trong lĩnh vực niềng răng chỉnh nha, răng sứ thẩm mỹ Từng công tác tại Bệnh viện Răng Hàm Mặt Trung Ương TP. HCM</p>
  </div>
</div>


        <div className="sxh-schedule">
          <h3>📅 LỊCH KHÁM</h3>
          <div className="sxh-slots">
            {availableSlots.map((time, idx) => (
              <button key={idx} className="sxh-slot" onClick={() => handleSlotClick(time)}>{time}</button>
            ))}
          </div>
        
        </div>
        <div className="sxh-price">
        <h3>💰 GIÁ KHÁM</h3>
        <p><strong> 600.000đ</strong> <span className="sxh-price-detail"></span></p>
        </div>


        <div className="sxh-details">
          <h3>Khám và điều trị</h3>
          <ul>
            <li>Niềng răng chỉnh nha</li>
            <li>Tẩy trắng răng chuyên sâu</li>
            <li> Răng sứ thẩm mỹ</li>
            <li> Nha khoa tổng quát </li>
            <li> Điều trị tủy răng</li>
            <li> Nhổ răng khôn mọc ở vị trí khó</li>
          </ul>

          <h3>Quá trình công tác</h3>
          <ul>
            <li> Từng công tác tại Bệnh viện Quốc Tế Đồng Nai</li>
            <li> Từng công tác tại Khoa Răng Hàm Mặt - Bệnh Viện Trung Ương Huế </li>
            <li> Từng công tác tại Bệnh viện Răng Hàm Mặt Trung Ương TP. HCM</li>
            <li> Chuyên gia về lĩnh vực niềng răng chỉnh nha </li>
          </ul>

           <h3>Quá trình đào tạo</h3>
          <ul>
            <li>Tốt nghiệp Bác sĩ Chuyên khoa I Nha khoa</li>
            <li>Tốt nghiệp chính quy chuyên khoa Răng Hàm Mặt</li>
          </ul>
        </div>
      </div>
      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
      <Footer />
    </>
  );
};

export default Sxh1;  