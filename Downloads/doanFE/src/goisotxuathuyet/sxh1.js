import React, { useState } from 'react';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/sxh.css";
import { useNavigate } from 'react-router-dom';
import LgModal from '../components/lgModal';
import gxh from '../assets/img/Goixetnghiem/Gsotxuathuyet.png';

const Sxh1 = () => {
  const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate(); 
  const [pendingLink, setPendingLink] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const availableSlots = [
    "18:00 - 18:30",
    "18:30 - 19:00",
    "19:00 - 19:30",
    "19:30 - 20:00"
  ];

const handleSlotClick = (time) => {
  const token = localStorage.getItem('token');
  const name = encodeURIComponent("XÉT NGHIỆM CHUẨN ĐOÁN SỐT XUẤT HUYẾT");
  const price = 569000;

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
          <img src={gxh} alt="Gói sốt xuất huyết" className="sxhh-img" />
          <div className="sxhh-info">
            <h1>Gói xét nghiệm chẩn đoán sốt xuất huyết</h1>
            <p>Gói xét nghiệm giúp chẩn đoán sốt xuất huyết thông qua các xét nghiệm như: xét nghiệm NS1, xét nghiệm kháng thể IgG, xét nghiệm IgM,...</p>
         
          </div>
        </div>

        <div className="sxh-schedule">
          <h3>📅 LỊCH XÉT NGHIỆM</h3>
          <div className="sxh-slots">
            {availableSlots.map((time, idx) => (
              <button key={idx} className="sxh-slot" onClick={() => handleSlotClick(time)}>{time}</button>
            ))}
          </div>
          <p className="sxh-warning">🔥 Sau 15h không nhận lấy mẫu tại nhà và dịch vụ chẩn đoán hình ảnh (siêu âm, X-Quang), quý khách vui lòng chọn khung giờ sớm hơn</p>
        </div>
        <div className="sxh-price">
        <h3>💰 GIÁ XÉT NGHIỆM</h3>
        <p><strong>569.000đ</strong> <span className="sxh-price-detail"> (Đã bao gồm phí lấy mẫu và xử lý kết quả)</span></p>
        </div>


        <div className="sxh-details">
          <h3>Gói xét nghiệm thực hiện bởi Trung tâm xét nghiệm IMS</h3>
          <ul>
            <li>Phòng xét nghiệm tân tiến với nhiều thiết bị, máy móc hiện đại</li>
            <li>Dàn hệ thống máy xét nghiệm tự động đảm bảo kết quả nhanh chóng và chính xác</li>
            <li>Sử dụng kỹ thuật lấy mẫu chân không - giảm cảm giác đau, giảm nguy cơ vỡ ven và vỡ hồng cầu</li>
            <li>Danh mục xét nghiệm đa dạng phục vụ theo từng nhu cầu thăm khám, kiểm tra sức khỏe</li>
            <li>Mạng lưới cơ sở lấy mẫu xét nghiệm rộng lớn trên các quận và một số tỉnh thành miền nam Việt Nam - thuận tiện cho việc di chuyển</li>
            <li>Các kết quả trong phòng thí nghiệm được quản lý thông qua hệ thống nội kiểm (IQC) và ngoại kiểm (EQC)</li>
          </ul>

          <table className="sxh-table">
            <thead>
              <tr><th colSpan="2">Danh mục Xét nghiệm</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Dengue NS1 Ag</td></tr>
              <tr><td>2</td><td>Dengue Ab IgG</td></tr>
              <tr><td>3</td><td>Dengue Ab IgM</td></tr>
              <tr><td>4</td><td><strong>Xét nghiệm Công thức máu</strong><br /><small>Để đánh giá tổng quan sức khỏe của bạn và phát hiện các rối loạn bệnh thiếu máu hay bệnh bạch cầu</small></td></tr>
              <tr><td>5</td><td><strong>Tổng phân tích nước tiểu</strong><br /><small>Phát hiện sớm các bệnh về đường tiết niệu, gan, thận, sỏi mật, sỏi thận</small></td></tr>
              <tr><td>6</td><td>Cặn lắng nước tiểu</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
      <Footer />
    </>
  );
};

export default Sxh1;  