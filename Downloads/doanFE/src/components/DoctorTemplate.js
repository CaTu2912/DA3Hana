import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from "../Footer";
import LgModal from '../components/lgModal'; // Đảm bảo đúng đường dẫn

const DoctorTemplate = ({ name, image, description, slots, details, clinic, selectedTime }) => {
  const today = new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSlotClick = (slot) => {
    const token = localStorage.getItem('token'); // hoặc kiểm tra cookies nếu cần
    if (!token) {
      setShowModal(true);
    } else {
      slot.onClick(); // gọi logic chọn khung giờ
    }
  };

  return (
    <div>

      {showModal && (
        <LgModal
          onClose={() => setShowModal(false)}
          onLogin={() => {
            setShowModal(false);
            navigate('/Dangnhap');
          }}
        />
      )}

      <section className="doctor-container">
  
        {selectedTime && (
          <div className="selected-time">
            <h3>Bạn đã chọn khung giờ: {selectedTime}</h3>
            <p>Vui lòng xác nhận hoặc chọn khung giờ khác.</p>
          </div>
        )}
        <div className="doctor-header">
          <img src={image} alt={name} className="doctor-avatar" />
          <h2>{name}</h2>
        </div>

        <div className="doctor-infoo">
          {description?.map((desc, i) => (
            <p key={`desc-${i}`}>{desc}</p> 
          ))}
        </div>

        <div className="schedule-section">
          <h3>Hôm nay - {today}</h3>
          <div className="schedule-grid">
            {Array.isArray(slots) &&
              slots.map((slot, index) => (
                <button
                  key={`slot-${index}`}
                  onClick={() => handleSlotClick(slot)}
                  className={`schedule-slot ${slot.time === selectedTime ? 'selected' : ''}`}
                >
                  {slot.time}
                </button>
              ))}
          </div>
        </div>

        <div className="doctor-details">
          {details?.map((section, i) => (
            <div key={`section-${i}`}>
              <h3>{section.title}</h3>
              <ul>
                {section.subsections ? (
                  section.subsections.map((sub, j) => (
                    <React.Fragment key={`subsection-${j}`}>
                      <h4>{sub.subtitle}</h4>
                      {sub.items.map((item, k) => (
                        <li key={`subitem-${j}-${k}`}>{item}</li>
                      ))}
                    </React.Fragment>
                  ))
                ) : (
                  section.items.map((item, k) => (
                    <li key={`item-${k}`}>{item}</li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="clinic-info">
          <h3>ĐỊA CHỈ KHÁM</h3>
          <p><strong>{clinic?.name}</strong></p>
          <p>{clinic?.address}</p>
          <p><strong>GIÁ KHÁM:</strong> {clinic?.price}</p>
          <p>
            <strong>LOẠI BẢO HIỂM ÁP DỤNG:</strong>{' '}
            <Link to={clinic?.insuranceLink}>Xem chi tiết</Link>
          </p>
        </div>
      </section>
       <Footer />
    </div>
  );
};
export default DoctorTemplate;