
import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/bacsi/bsnga.jpg';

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
  const name = encodeURIComponent("Nhổ răng");
  const price = 150000;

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
    <img src={gxh} alt="Bác sĩ Chuyên khoa I Trần Thị Mỹ Nga" />
  </div>
  <div className="doctor-info">
    <h1>Bác sĩ Chuyên khoa I Trần Thị Mỹ Nga</h1>
    <p>Bác sĩ có hơn 20 năm kinh nghiệm học tập và làm việc về lĩnh vực Nha khoa, Niềng răng,...</p>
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
        <p><strong> 150.000đ</strong> <span className="sxh-price-detail"></span></p>
        </div>


        <div className="sxh-details">
          <h3>Khám và điều trị</h3>
          <ul>
            <li>Nha khoa và chỉnh nha</li>
            <li>Niềng răng chỉnh nha cho mọi trường hợp răng hô, móm, lệch lạc, sai khớp cắn</li>
            <li>Nha khoa thẩm mỹ: Tẩy trắng răng, điều chỉnh cười hở lợi, Bọc răng sứ thiết kế nụ cười, Phục hình răng,...</li>
          </ul>

          <h3>Quá trình công tác</h3>
          <ul>
            <li>Chuyên gia về lĩnh vực niềng răng chỉnh nha</li>
            <li>Chuyên gia Điều trị chuyên sâu về lĩnh vực Răng Hàm Mặt</li>
          </ul>

           <h3>Quá trình đào tạo</h3>
          <ul>
            <li>Tốt nghiệp Chứng chỉ chỉnh nha (2022)</li>
            <li>Tốt nghiệp Bác sĩ Chuyên khoa I Nha khoa (2022)</li>
            <li>Chứng chỉ hành nghề khám chữa bệnh do Sở Y tế cấp phép (2018) </li>
            <li>Tốt nghiệp Bác sĩ Răng Hàm Mặt - Đại học Y Dược TP. HCM (2011)</li>
          </ul>
        </div>
      </div>
      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
      <Footer />
    </>
  );
};

export default Sxh1;  