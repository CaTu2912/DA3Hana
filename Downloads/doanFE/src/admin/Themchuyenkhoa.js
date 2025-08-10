import React, { useState } from 'react';
import axios from 'axios';
import '../assets/css/Themchuyenkhoa.css';
import Sidebar from './Sidebar';
import { useNavigate } from 'react-router-dom';

const Themchuyenkhoa = () => {
  const [ten, setTen] = useState('');
  const [hinhanh, setHinhanh] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const navigate = useNavigate();

  const closeModal = () => {
    setShowModal(false);
    setModalMessage('');
  };

  const showModalWithTimeout = (message, redirect = false) => {
    setModalMessage(message);
    setShowModal(true);
    setTimeout(() => {
      closeModal();
      if (redirect) navigate('/Themchuyenkhoa');
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Kiểm tra tên chuyên khoa rỗng
    if (!ten.trim()) {
      showModalWithTimeout(' Vui lòng nhập tên chuyên khoa!');
      return;
    }

    // Kiểm tra chưa chọn hình ảnh
    if (!hinhanh) {
      showModalWithTimeout(' Vui lòng chọn hình ảnh!');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('ten', ten);
      formData.append('hinhanh', hinhanh);

      await axios.post('http://localhost:5000/api/Chuyenkhoa', formData);

      setTen('');
      setHinhanh(null);

      showModalWithTimeout(' Thêm chuyên khoa thành công!', true);
    } catch (err) {
      showModalWithTimeout(' Lỗi khi thêm chuyên khoa!');
    }
  };

  return (
    <div className="add-specialty-wrapper">
      <Sidebar />
      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="add-specialty-form"
      >
        <h2>THÊM CHUYÊN KHOA</h2>

        <h4> Tên chuyên khoa </h4>
        <input
          type="text"
          value={ten}
          onChange={(e) => setTen(e.target.value)}
          placeholder="Tên chuyên khoa"
        />

        <h4> Hình ảnh </h4>
        <input
          type="file"
          onChange={(e) => setHinhanh(e.target.files[0])}
          accept="image/*"
        />

        <div className="center-button">
          <button type="submit">Thêm</button>
        </div>
      </form>

      {showModal && (
        <div className="modal-overlay-center">
          <div className="modal-box">
            <button className="modal-close-btn" onClick={closeModal}>
              ❌
            </button>
            <h3>{modalMessage}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Themchuyenkhoa
