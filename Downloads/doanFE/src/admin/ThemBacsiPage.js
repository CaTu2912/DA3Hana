import React from 'react';
import ThemBs from './ThemBs';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const ThemBacsiPage = () => {
  const handleSubmit = async (doctorData) => {
    const formData = new FormData();

    formData.append('Id', uuidv4());
    formData.append('Hoten', doctorData.name);
    formData.append('Trinhdo', doctorData.experience); // Trình độ
    formData.append('Chuyenkhoa', doctorData.specialty); // Chuyên khoa
    formData.append('Quatrinhcongtac', doctorData.workingProcess);
    formData.append('Quatrinhdaotao', doctorData.trainingProcess);
    formData.append('Mota', JSON.stringify([doctorData.description]));
    formData.append('Hinhanh', doctorData.image);
    formData.append('Gio', doctorData.time);
    formData.append('Ngay', doctorData.date);
    formData.append('Khamvadeutri', doctorData.treatment);
    formData.append('price', doctorData.price);

    try {
      await axios.post('/api/hosocanhan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Tạo bác sĩ thành công!');
    } catch (error) {
      console.error('Lỗi tạo bác sĩ:', error);
      alert('Đã xảy ra lỗi khi tạo bác sĩ.');
    }
  };

  return <ThemBs onSubmit={handleSubmit} />;
};

export default ThemBacsiPage;
