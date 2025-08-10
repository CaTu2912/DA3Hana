



import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/bacsi/bsphuongthao.jpg';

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
  const name = encodeURIComponent("Bác sĩ Lê Ngọc Quỳnh");
  const price = 100000;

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
    <img src={gxh} alt="Điều trị các tình trạng viêm lợi " />
  </div>
  <div className="doctor-info">
    <h1>Bác sĩ Lê Ngọc Quỳnh</h1>
    <p>Hơn 10 năm cống hiến trong lĩnh vực răng sứ thẩm mỹ </p>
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
        <p><strong> 100.000đ</strong> <span className="sxh-price-detail"></span></p>
        </div>


        <div className="sxh-details">
          <h3>Khám và điều trị</h3>
          <ul>
            <li>Chuyên phục hình răng sứ thẩm mỹ theo xu hướng bảo tồn răng thật tối đa</li>
            <li>Nha khoa tổng quát</li>
            <li> Viêm lợi cấp tính</li>
            <li> Ung thư do viêm lợi </li>
          </ul>

          <h3>Quá trình công tác</h3>
          <ul>
            <li> Trưởng phòng khám tại Nha khoa quốc tế Dencos Luxury (2016 - 2019)</li>
            <li> Từng công tác tại: Bệnh viện răng hàm mặt – Bệnh Viện Thẩm mỹ, Trung tâm Phòng khám đa khoa, Bệnh viện đa khoa tại Hà Nội và TP. Hồ Chí Minh</li>
          </ul>

           <h3>Quá trình đào tạo</h3>
          <ul>
            <li>Tốt nghiệp chính quy Bác sĩ chuyên khoa Răng Hàm Mặt Đại học Y Khoa Lahabana Cuba</li>
            <li>Tham gia nhiều khóa học nâng cao về chuyên môn phục hình răng, nha khoa thẩm mỹ tại các cơ sở đầu ngành tổ chức</li>
          </ul>
        </div>
      </div>
      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
      <Footer />
    </>
  );
};

export default Sxh1;  