import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DoctorTemplate from './DoctorTemplate';
import { useNavigate, useParams } from 'react-router-dom';
import LgModal from './lgModal';

const Danhsachbacsi = () => {
  const { id } = useParams(); // lấy id từ URL
  const [doctor, setDoctor] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [pendingLink, setPendingLink] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/hosocanhan/${id}`);
        setDoctor(response.data);
      } catch (err) {
        console.error('Lỗi khi tải bác sĩ:', err);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleSlotClick = (time) => {
    const token = localStorage.getItem('token');
    const link = `/maulichhen/${id}?time=${time}`;
    if (!token) {
      setPendingLink(link);
      setSelectedTime(time);
      setShowModal(true);
    } else {
      setSelectedTime(time);
      navigate(link);
    }
  };

  const handleLogin = () => {
    setShowModal(false);
    if (pendingLink) {
      navigate(pendingLink);
    } else {
      navigate('/Dangnhap');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setPendingLink(null);
  };

  if (!doctor) return <p>Đang tải bác sĩ...</p>;

  // Xử lý giờ khám
  const slots = doctor.Gio?.split(',').map((time) => ({
    time,
    link: `/doctor/${id}?time=${time}`,
    onClick: () => handleSlotClick(time)
  })) || [];

  let treatmentItems = [];
try {
  const raw = doctor.Khamvadeutri;
  if (!raw) {
    treatmentItems = [];
  } else if (Array.isArray(raw)) {
    treatmentItems = raw;
  } else if (typeof raw === 'string') {
    try {
      treatmentItems = JSON.parse(raw);
      if (!Array.isArray(treatmentItems)) {
        treatmentItems = raw.split(',').map(item => item.trim());
      }
    } catch {
      treatmentItems = raw.split(',').map(item => item.trim());
    }
  }
} catch (e) {
  console.warn("Khamvadeutri không hợp lệ:", doctor.Khamvadeutri);
}
  return (
    <div>
      <DoctorTemplate
        name={doctor.Hoten}
        image={`http://localhost:5000/${doctor.Hinhanh}`}
        description={doctor.Mota}
        slots={slots}
        details={[
          {
            title: 'Khám và điều trị',
            subsections: [
              {
                items: treatmentItems
              }
            ]
          },
          {
            title: 'Quá trình công tác',
            items: doctor.Quatrinhcongtac?.split('\n') || []
          },
          {
            title: 'Quá trình đào tạo',
            items: doctor.Quatrinhdaotao?.split('\n') || []
          }
        ]}
        clinic={{
          address: "Địa chỉ: 27A/21 Đường Hoàng Văn Thụ, Quận 2, Thành phố Hồ Chí Minh",
          price: `${doctor.price}đ`,
          insuranceLink: "/insurance"
        }}
        selectedTime={selectedTime}
      />

      {showModal && <LgModal onLogin={handleLogin} onClose={handleCloseModal} />}
    </div>
  );
};

export default Danhsachbacsi;
