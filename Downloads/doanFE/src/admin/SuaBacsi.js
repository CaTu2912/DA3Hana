import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../assets/css/ThemBs.css';
import Sidebar from "./Sidebar";

const TIME_SLOTS = [
  "08:00-08:30", "08:30-09:00", "09:00-09:30", "09:30-10:00", "10:00-10:30",
  "13:00-13:30", "13:30-14:00", "14:00-14:30", "14:30-15:00"
];

const SuaDsBacsi = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const closeModal = () => {
  setShowModal(false);
  setModalMessage('');
};


  const [doctorData, setDoctorData] = useState({
    Hoten: '',
    Trinhdo: '',
    Chuyenkhoa: '',
    Quatrinhcongtac: '',
    Quatrinhdaotao: '',
    price: '',
    Ngay: '',
    Gio: '',
    Mota: [],
    Khamvadeutri: '',
    Hinhanh: '',
  });

  const [newImage, setNewImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/hosocanhan/${id}`);
        const data = res.data;
        setDoctorData({
          Hoten: data.Hoten,
          Trinhdo: data.Trinhdo,
          Chuyenkhoa: data.Chuyenkhoa,
          Quatrinhcongtac: data.Quatrinhcongtac,
          Quatrinhdaotao: data.Quatrinhdaotao,
          price: data.price,
          Ngay: data.Ngay?.split('T')[0] || '',
          Gio: data.Gio || '',
          Mota: data.Mota || [],
          Khamvadeutri: data.Khamvadeutri,
          Hinhanh: data.Hinhanh,
        });
      } catch (err) {
        console.error('Lỗi khi tải thông tin bác sĩ:', err);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctorData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMotaChange = (index, value) => {
    const newMota = [...doctorData.Mota];
    newMota[index] = value;
    setDoctorData((prev) => ({ ...prev, Mota: newMota }));
  };

  const addMotaField = () => {
    setDoctorData((prev) => ({ ...prev, Mota: [...prev.Mota, ''] }));
  };

  const handleImageChange = (e) => {
    setNewImage(e.target.files[0]);
  };

  const handleTimeSlotChange = (slot, checked) => {
    const selected = doctorData.Gio ? doctorData.Gio.split(',').filter(Boolean) : [];
    if (checked) {
      selected.push(slot);
    } else {
      const index = selected.indexOf(slot);
      if (index > -1) selected.splice(index, 1);
    }
    setDoctorData((prev) => ({ ...prev, Gio: selected.join(',') }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Chuyển giá sang số và kiểm tra
  const priceValue = Number(doctorData.price);
  if (isNaN(priceValue) || priceValue < 100000) {
    setModalMessage(' Giá khám phải là số và từ 100 nghìn đồng trở lên!');
    setShowModal(true);
    return; // Dừng xử lý nếu không hợp lệ
  }

    try {
      const formData = new FormData();
      formData.append('Hoten', doctorData.Hoten);
      formData.append('Trinhdo', doctorData.Trinhdo);
      formData.append('Chuyenkhoa', doctorData.Chuyenkhoa);
      formData.append('Quatrinhcongtac', doctorData.Quatrinhcongtac);
      formData.append('Quatrinhdaotao', doctorData.Quatrinhdaotao);
      formData.append('price', doctorData.price);
      formData.append('Ngay', doctorData.Ngay);
      formData.append('Gio', doctorData.Gio);
      formData.append('Mota', JSON.stringify(doctorData.Mota));
      formData.append('Khamvadeutri', doctorData.Khamvadeutri);
      if (newImage) {
        formData.append('Hinhanh', newImage);
      }

      await axios.put(`http://localhost:5000/api/hosocanhan/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setModalMessage(' Cập nhật bác sĩ thành công!');
      setShowModal(true);
      // ⏳ Tự động chuyển sau 2.5 giây
    setTimeout(() => {
      navigate('/Dsbacsi');
    }, 1000);
  } catch (err) {
    console.error(' Lỗi khi cập nhật:', err);
    setModalMessage(' Cập nhật thất bại!');
    setShowModal(true);
    }
  };

  return (
    <div className="edit-doctor-wrapper1">
      <Sidebar />
      <form onSubmit={handleSubmit} className="edit-doctor-form1">
        <h2 className="form-title">SỬA HỒ SƠ BÁC SĨ</h2>

        {step === 1 && (
          <>
           

            <div className="form-columns1">
              <label>Ngày khám:</label>
              <input type="date" name="Ngay" value={doctorData.Ngay} onChange={handleChange} />

              <label>Khung giờ khám:</label>
              <div className="time-slot-container">
                {TIME_SLOTS.map((slot) => (
                  <label key={slot} className="time-slot-item">
                    <input
                      type="checkbox"
                      value={slot}
                      checked={doctorData.Gio?.split(',').includes(slot)}
                      onChange={(e) => handleTimeSlotChange(slot, e.target.checked)}
                    />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>

              <label>Mô tả ngắn số năm kinh nghiệm trong nghành:</label>
              {doctorData.Mota.map((mota, index) => (
                <input
                  key={index}
                  type="text"
                  value={mota}
                  onChange={(e) => handleMotaChange(index, e.target.value)}
                  className="w-full mb-2"
                />
              ))}

              <div className="form-column1">
                <label>Tên bác sĩ:</label>
                <input type="text" name="Hoten" value={doctorData.Hoten} onChange={handleChange} required />

                <label>Trình độ:</label>
                <input type="text" name="Trinhdo" value={doctorData.Trinhdo} onChange={handleChange} />
              </div>

              <div className="form-column1">
                <label>Chuyên khoa:</label>
                <input type="text" name="Chuyenkhoa" value={doctorData.Chuyenkhoa} onChange={handleChange} />

                <label>Giá khám: (Đơn vị: nghìn đồng)</label>
                <input type="text" name="price" value={doctorData.price} onChange={handleChange} />
              </div>
            </div>

            <button type="button" className="next-btn1" onClick={() => setStep(2)}>Tiếp tục →</button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="form-column1 full-width">
              <label>Quá trình công tác:</label>
              <textarea name="Quatrinhcongtac" value={doctorData.Quatrinhcongtac} onChange={handleChange} />

              <label>Quá trình đào tạo:</label>
              <textarea name="Quatrinhdaotao" value={doctorData.Quatrinhdaotao} onChange={handleChange} />

              <label>Dịch vụ khám và điều trị:</label>
              <textarea name="Khamvadeutri" value={doctorData.Khamvadeutri} onChange={handleChange} />            
            </div>

            <div className="form-buttons1">
              <button type="button" className="back-btn" onClick={() => setStep(1)}>← Quay lại</button>
              <button type="submit" className="update-btn1">Cập nhật</button>
            </div>
          </>
        )}
      </form>

{showModal && (
  <div className="modal-overlay-center">
    <div className="modal-box">
      <button className="modal-close-btn" onClick={closeModal}>❌</button>
      <h3>{modalMessage}</h3>
    </div>
  </div>
)}



    </div>
  );
};

export default SuaDsBacsi;
