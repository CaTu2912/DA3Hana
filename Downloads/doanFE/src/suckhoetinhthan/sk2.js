
import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/bacsi/pgstranduc.png';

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
  const name = encodeURIComponent("Sức khỏe tinh thần_02");
  const price = 350000;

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
    <img src={gxh} alt="Bác sĩ Vũ Văn An" />
  </div>
  <div className="doctor-info">
    <h1>Bác sĩ Vũ Văn An</h1>
    <p>Khám điều trị các bệnh lí: Mất ngủ, rối loạn lo âu, ảo giác, rối loạn lưỡng cực</p>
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
        <p><strong> 350.000đ</strong> <span className="sxh-price-detail"></span></p>
        </div>


        <div className="sxh-details">
          <h3>Khám và điều trị</h3>
          <ul>
            <li>Bệnh lý về rối loạn lưỡng cực</li>
            <li>Rối loạn lo âu</li>
            <li>Mất ngủ</li>
          </ul>

          <h3>Quá trình công tác</h3>
          <ul>
            <li>Chuyên gia về lĩnh vực tâm lý</li>
            <li>Chuyên gia Điều trị chuyên sâu tâm lý học</li>
          </ul>

           <h3>Quá trình đào tạo</h3>
          <ul>
            <li>Tốt nghiệp tại Đại học Y Dược TP.HCM(2022)</li>
            <li>Đạt thành tích trong lĩnh vực nghiên cứu về tâm lý học 2023</li>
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