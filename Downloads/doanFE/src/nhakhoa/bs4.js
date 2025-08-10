



import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/bacsi/gshavanquyet.jpg';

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
  const name = encodeURIComponent("Thạc sĩ, Bác sĩ Nguyễn Trung Khánh");
  const price = 1500000;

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
    <h1>Thạc sĩ, Bác sĩ Nguyễn Trung Khánh</h1>
    <p>Gần 15 năm kinh nghiệm về lĩnh vực Răng Hàm Mặt, Implant,..</p>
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
        <p><strong> 1.500.000đ</strong> <span className="sxh-price-detail"></span></p>
        </div>


        <div className="sxh-details">
          <h3>Khám và điều trị</h3>
          <ul>
            <li>Bác sĩ là chuyên gia cấy ghép Implant với nhiều năm kinh nghiệm trong điều trị phục hồi răng mất</li>
            <li>Mất 1 răng</li>
            <li> Mất răng toàn hàm</li>
            <li> Mất nhiều răng </li>
            <li> Răng sâu: Xuất hiện lỗ đen, lỗ chấm li ti trên bề mặt răng</li>
            <li> iêm nha chu: Nướu, xương ổ răng, dây chằng nha chu và răng đều bị viêm nhiễm, Túi mủ, răng lung lay, có mùi hôi miệng</li>
          </ul>

          <h3>Quá trình công tác</h3>
          <ul>
            <li> Bác sĩ chuyên khoa răng hàm mặt, Đại học Y Dược Thành phố Hồ Chí Minh (2015 - 2025)</li>
            <li> Bác sĩ đa khoa, Đại học Y Dược Thành phố Hồ Chí Minh (2011 - 2015) </li>
          </ul>

           <h3>Quá trình đào tạo</h3>
          <ul>
            <li>Tốt nghiệp chuyên khoa cấp 1 Răng - Hàm - Mặt, Đại học Y Dược TP. HCM (2017)</li>
            <li>ốt nghiệp Bác sĩ Đa Khoa Đại Học Y Dược, Đại học Y Dược TP. HCM (2010)</li>
          </ul>
        </div>
      </div>
      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
      <Footer />
    </>
  );
};

export default Sxh1;  