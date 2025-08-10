import React, { useState } from 'react';
import DoctorTemplate from '../../components/DoctorTemplate';
import { useNavigate } from 'react-router-dom';
import LgModal from '../../components/lgModal';
import doctorImage from '../../assets/img/bacsi/bshoe.jpg';

export const VuVanHoe = {
  doctorInfo: {
    name: "PGS. TS. BSCKII. TTUT Vũ Văn Hòe",
    description: [
      "Bác sĩ có 35 năm kinh nghiệm về lĩnh vực Cột sống, Thần kinh, Cơ xương khớp"
    ],
    experience: "35 năm kinh nghiệm trong lĩnh vực Cột sống, Thần kinh và Cơ xương khớp",
    address: "Thành phố Hà Nội"
  },
  availableSlots: [
    { time: "08:00 - 08:30", link: "/lichhen-vvh?time=08:00-08:30" },
    { time: "08:30 - 09:00", link: "/lichhen-vvh?time=08:30-09:00" },
    { time: "09:00 - 09:30", link: "/lichhen-vvh?time=09:00-09:30" },
    { time: "09:30 - 10:00", link: "/lichhen-vvh?time=09:30-10:00" },
    { time: "10:00 - 10:30", link: "/lichhen-vvh?time=10:00-10:30" },
    { time: "10:30 - 11:00", link: "/lichhen-vvh?time=10:30-11:00" },
    { time: "11:00 - 11:30", link: "/lichhen-vvh?time=11:00-11:30" },
    { time: "13:00 - 13:30", link: "/lichhen-vvh?time=13:00-13:30" },
    { time: "13:30 - 14:00", link: "/lichhen-vvh?time=13:30-14:00" },
    { time: "14:00 - 14:30", link: "/lichhen-vvh?time=14:00-14:30" },
    { time: "14:30 - 15:00", link: "/lichhen-vvh?time=14:30-15:00" },
    { time: "15:00 - 15:30", link: "/lichhen-vvh?time=15:00-15:30" },
    { time: "15:30 - 16:00", link: "/lichhen-vvh?time=15:30-16:00" }
  ],
  details: [
    {
      title: "Khám và điều trị",
      subsections: [
        {
          subtitle: "Các bệnh lý chuyên khoa",
          items: [
            "Các bệnh lý về cột sống",
            "Các bệnh lý liên quan đến thần kinh",
            "Các bệnh lý liên quan đến cơ xương khớp"
          ]
        }
      ]
    },
    {
      title: "Quá trình công tác",
      items: [
        "Bộ môn Khoa Phẫu thuật thần kinh, Bệnh viện Quân y 103, Học viện Quân Y",
        "Nguyên Chủ nhiệm Bộ môn kiêm Chủ nhiệm Khoa"
      ]
    },
    {
      title: "Quá trình đào tạo",
      items: [
        "Bác sĩ Chuyên khoa cấp II, Học viện Quân y (2010 - 2011)",
        "Tiến sỹ Y khoa, Hệ chính quy, Học viện Quân y (1996 - 2000)",
        "Cao học Phẫu thuật thần kinh, Hệ chính quy, Học viện Quân y (1993 - 1995)",
        "Bác sĩ Đa khoa, Hệ chính quy, Học viện Quân y (1982 - 1988)",
        "Đào tạo về vi phẫu thần kinh tại Fujita Health University Hospital, Nhật Bản",
        "Tham dự nhiều khóa tập huấn kỹ thuật và các hội nghị quốc tế chuyên ngành tại các nước Mỹ, Pháp, Đức, Áo, Hàn Quốc, Singapore, Thái Lan, Philippines,..."
      ]
    }
  ],
  clinic: {
    name: "Phòng khám Spinetech Clinic",
    address: "Tòa nhà GP, 257 Giải Phóng, Phương Mai, Đống Đa, Hà Nội",
    price: "500.000đ",
    insuranceLink: "/insurance"
  },
  doctorImage: doctorImage
};

const DoctorPage = () => {
  const { doctorInfo, availableSlots, details, clinic, doctorImage } = VuVanHoe;
  const [showModal, setShowModal] = useState(false);
  const [pendingLink, setPendingLink] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null); // Thêm trạng thái selectedTime
  const navigate = useNavigate();

  const handleSlotClick = (link, time) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setPendingLink(link); // Lưu link để dùng sau khi đăng nhập
      setSelectedTime(time); // Cập nhật selectedTime
      setShowModal(true);
    } else {
      setSelectedTime(time); // Cập nhật selectedTime khi đã đăng nhập
      navigate(link);     
    }
  };

  const handleLogin = () => {
    setShowModal(false);
    if (pendingLink) {
      navigate(pendingLink); // Sau khi login thành công (nếu muốn xử lý sau login)
    } else {
      navigate('/Dangnhap');    // Chuyển đến trang login
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setPendingLink(null);
  };

  const slotElements = availableSlots.map((slot) => ({
    ...slot,
    onClick: () => handleSlotClick(slot.link)
  }));
return (
  <>
  <DoctorTemplate
    name={doctorInfo.name}
    image={doctorImage}
    description={doctorInfo.description}
    slots={slotElements}
    details={details}
    clinic={clinic}
    selectedTime={selectedTime}
  />
  {showModal && (
    <LgModal onLogin={handleLogin} onClose={handleCloseModal} />
  )}
</>
);
};

export default DoctorPage;