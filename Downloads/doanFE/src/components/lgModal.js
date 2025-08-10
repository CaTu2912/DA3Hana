import React from 'react';
import '../assets/css/lg.css'; 

const LgModal = ({ onClose, onLogin }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Yêu cầu đăng nhập</h2>
        <p className="modal-message">Vui lòng đăng nhập để đặt lịch hẹn với bác sĩ.</p>
        <div className="modal-actions">
          <button onClick={onLogin} className="modal-button modal-button-login">
            Đăng nhập
          </button>
          <button onClick={onClose} className="modal-button modal-button-close">
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default LgModal;
