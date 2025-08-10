import React, { useState, useEffect } from 'react';
import '../assets/css/ThemBs.css';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './Sidebar';
import { useNavigate } from 'react-router-dom';

const TIME_SLOTS = [
  "08:00-08:30", "08:30-09:00", "09:00-09:30", "09:30-10:00", "10:00-10:30",
  "13:00-13:30", "13:30-14:00", "14:00-14:30", "14:30-15:00"
];

const ThemBs = () => {
  const [step, setStep] = useState(1);
  const [doctorData, setDoctorData] = useState({
    name: '',
    description: '',
    experience: '',
    specialty: '',
    workingProcess: '',
    trainingProcess: '',
    image: null,
    price: '',
    time: '',
    date: '',
    treatment: '',
  });

  const [specialties, setSpecialties] = useState([]);
  const [modalMessage, setModalMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/Chuyenkhoa');
        setSpecialties(res.data);
      } catch (error) {
        console.error('Lỗi khi lấy danh sách chuyên khoa:', error);
      }
    };
    fetchSpecialties();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctorData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setDoctorData((prev) => ({ ...prev, image: file }));
  };

  const handleTimeSlotChange = (slot, checked) => {
    const selected = doctorData.time ? doctorData.time.split(',').filter(Boolean) : [];
    if (checked) {
      selected.push(slot);
    } else {
      const index = selected.indexOf(slot);
      if (index > -1) selected.splice(index, 1);
    }
    setDoctorData((prev) => ({ ...prev, time: selected.join(',') }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('Id', uuidv4());
      formData.append('Hoten', doctorData.name);
      formData.append('Trinhdo', doctorData.experience);
      formData.append('Chuyenkhoa', doctorData.specialty);
      formData.append('Quatrinhcongtac', doctorData.workingProcess);
      formData.append('Quatrinhdaotao', doctorData.trainingProcess);
      formData.append('Mota', JSON.stringify([doctorData.description]));
      formData.append('Hinhanh', doctorData.image);
      formData.append('Ngay', doctorData.date);
      formData.append('Gio', doctorData.time);
      formData.append('Khamvadeutri', doctorData.treatment);

      const response = await axios.post('http://localhost:5000/api/hosocanhan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.status === 201) {
        setModalMessage('✅ Hồ sơ đã được thêm thành công!');
        setShowModal(true);
        setDoctorData({
          name: '',
          description: '',
          experience: '',
          specialty: '',
          workingProcess: '',
          trainingProcess: '',
          image: null,
          price: '',
          time: '',
          date: '',
          treatment: '',
        });

        setTimeout(() => {
          navigate('/Dsbacsi');
        }, 2500);
      }
    } catch (err) {
      console.error('❌ Lỗi khi gửi dữ liệu:', err);
      setModalMessage('❌ Hồ sơ thêm thất bại!');
      setShowModal(true);
    }
  };

  return (
    <div className="edit-doctor-wrapper1">
      <Sidebar />
      <form onSubmit={handleSubmit} className="edit-doctor-form1">
        <h2 className="form-title">THÊM HỒ SƠ BÁC SĨ</h2>

        {step === 1 && (
          <>
            <div className="form-columns1">
              <label>Ngày khám:</label>
              <input type="date" name="date" value={doctorData.date} onChange={handleChange} />

              <label>Khung giờ khám:</label>
              <div className="time-slot-container">
                {TIME_SLOTS.map((slot) => (
                  <label key={slot} className="time-slot-item">
                    <input
                      type="checkbox"
                      value={slot}
                      checked={doctorData.time.includes(slot)}
                      onChange={(e) => handleTimeSlotChange(slot, e.target.checked)}
                    />
                    <span>{slot}</span>
                  </label>
                ))}
              </div>

              <div className="form-column1">
                <label>Tên bác sĩ:</label>
                <input type="text" name="name" value={doctorData.name} onChange={handleChange} required />

                <label>Trình độ:</label>
                <input type="text" name="experience" value={doctorData.experience} onChange={handleChange} />
              </div>

              <div className="form-column1">
                <label>Chuyên khoa:</label>
                <select name="specialty" value={doctorData.specialty} onChange={handleChange}>
                  <option value="">-- Chọn chuyên khoa --</option>
                  {specialties.map((ck) => (
                    <option key={ck._id} value={ck.ten}>
                      {ck.ten}
                    </option>
                  ))}
                </select>
                <label>Chọn ảnh bác sĩ:</label>
                <input type="file" accept="image/*" onChange={handleImageChange} />
              </div>
              
            </div>
             {/* Mô tả ngắn số năm kinh nghiệm */}
            <label>Mô tả ngắn số năm kinh nghiệm:</label>
            <textarea
              name="description"
              value={doctorData.description}
              onChange={handleChange}
              rows={3}
              className="wide-textarea"
            />

            <button type="button" className="next-btn1" onClick={() => setStep(2)}>Tiếp tục →</button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="form-column1 full-width">
              {/* Quá trình công tác */}
            <label>Quá trình công tác:</label>
            <textarea
              name="workingProcess"
              value={doctorData.workingProcess}
              onChange={handleChange}
              rows={5}
              className="wide-textarea"
            />

            {/* Quá trình đào tạo */}
            <label>Quá trình đào tạo:</label>
            <textarea
              name="trainingProcess"
              value={doctorData.trainingProcess}
              onChange={handleChange}
              rows={5}
              className="wide-textarea"
            />

            {/* Dịch vụ khám và điều trị */}
            <label>Dịch vụ khám và điều trị:</label>
            <textarea
              name="treatment"
              value={doctorData.treatment}
              onChange={handleChange}
              rows={5}
              className="wide-textarea"
            />
            </div>

            <div className="form-buttons1">
              <button type="button" className="back-btn" onClick={() => setStep(1)}>← Quay lại</button>
              <button type="submit" className="update-btn1">Thêm bác sĩ</button>
            </div>
          </>
        )}
      </form>

      {showModal && (
        <div className="modal-overlay-center">
          <div className="modal-box">
            <h3>{modalMessage}</h3>
            <button className="modal-close-btn" onClick={() => setShowModal(false)}>Đóng</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemBs;
