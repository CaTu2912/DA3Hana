import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/doctors.css"; 

import lqt from '../assets/img/bacsi/lequoctu.png';
import pbn from '../assets/img/bacsi/pbnguyen.jpg';
import nvl from '../assets/img/bacsi/nvly.jpg';
import nnt from '../assets/img/bacsi/ntthanh.jpg';
import nkd from '../assets/img/bacsi/nkduc.jpg';
import dth from '../assets/img/bacsi/dthue.jpg';
import dtth from '../assets/img/bacsi/dtthuyen.jpg';
import lmc from '../assets/img/bacsi/lmchau.jpg';
import ntlp from '../assets/img/bacsi/ntlphuong.jpg';
import lqv from '../assets/img/bacsi/bslequocviet.png';
import dmt from '../assets/img/bacsi/bsduongminhtri.jpg';
import vvh from '../assets/img/bacsi/bshoe.jpg';
import nnn from '../assets/img/bacsi/bsnguyenmat.jpg';
import ttmn from '../assets/img/bacsi/bsnga.jpg';
import ntt from '../assets/img/bacsi/bsthanh.png';
import pvb from '../assets/img/bacsi/tsbsckiiphamvanbung.jpg';
import ltbn from '../assets/img/bacsi/bsbich.jpg';
import ntha from '../assets/img/bacsi/pgshoaian.jpg';
import hvq from '../assets/img/bacsi/gshavanquyet.jpg';
import ntpt from '../assets/img/bacsi/bsphuongthao.jpg';
import lxt from '../assets/img/bacsi/bstaiantri.png';
import pvh from '../assets/img/bacsi/noisoi.jpg';
import nth from '../assets/img/bacsi/pgsnguyentronghung.jpg';
import td from '../assets/img/bacsi/pgstranduc.png';
import htv from '../assets/img/bacsi/bshuynhthevinh.jpg';

export const doctors = [
  { href: "/doctor/le-quoc-tu", src: lqt, alt: "le-quoc-tu", name: 'Bác sĩ chuyên khoa I Lê Quốc Tú', specialization: 'Tai Mũi Họng' },
  { href: "/doctor/pham-binh-nguyen", src: pbn, alt: "pham-binh-nguyen", name: 'Tiến sĩ, Bác sĩ Phạm Bình Nguyên', specialization: 'Tiêu hoá' },
  { href: "/doctor/nguyen-van-ly", src: nvl, alt: "nguyen-van-ly", name: 'Tiến sĩ, Bác sĩ Nguyễn Văn Lý', specialization: 'Tai Mũi Họng' },
  { href: "/doctor/nguyen-ngoc-thanh", src: nnt, alt: "nguyen-ngoc-thanh", name: 'Bác sĩ Chuyên khoa I Nguyễn Ngọc Thành', specialization: 'Tim mạch' },
  { href: "/doctor/nguyen-khac-duc", src: nkd, alt: "nguyen-khac-duc", name: 'TS.BS Nguyễn Khắc Đức', specialization: 'Tiêu hoá - Bệnh Viêm gan' },
  { href: "/doctor/do-thi-hue", src: dth, alt: "do-thi-hue", name: 'Bác sĩ Chuyên khoa II Đỗ Thị Huệ', specialization: 'Sản phụ khoa' },
  { href: "/doctor/duong-thi-thanh-huyen", src: dtth, alt: "duong-thi-thanh-huyen", name: 'Bác sĩ Chuyên khoa I Dương Thị Thanh Huyền', specialization: 'Tai Mũi Họng' },
  { href: "/doctor/le-minh-chau", src: lmc, alt: "le-minh-chau", name: 'Tiến sĩ, Bác sĩ Lê Minh Châu', specialization: 'Sản phụ khoa, Vô sinh - Hiếm muộn' },
  { href: "/doctor/nguyen-thi-luu-phuong", src: ntlp, alt: "nguyen-thi-luu-phuong", name: 'Bác sĩ Chuyên khoa II Nguyễn Thị Lưu Phương', specialization: 'Tiêu hoá' },
  { href: "/doctor/duong-minh-tri", src: dmt, alt: "duong-minh-tri", name: 'BSCKII Dương Minh Trí', specialization: 'Xương khớp' },
  { href: "/doctor/vu-van-hoe", src: vvh, alt: "vu-van-hoe", name: 'PGS. TS. BSCKII. TTUT Vũ Văn Hòe', specialization: 'Xương khớp' },
  { href: "/doctor/le-quoc-viet", src: lqv, alt: "le-quoc-viet", name: 'Tiến sĩ, Bác sĩ chuyên khoa II Lê Quốc Việt', specialization: 'Xương khớp' },
  { href: "/doctor/nguyen-ngoc-nguyen", src: nnn, alt: "nguyen-ngoc-nguyen", name: 'Bác sĩ Nguyễn Ngọc Nguyên', specialization: 'Mắt' },
  { href: "/doctor/tran-thi-my-nga", src: ttmn, alt: "tran-thi-my-nga", name: 'Bác sĩ Chuyên khoa I Trần Thị Mỹ Nga', specialization: 'Nha khoa' },
  { href: "/doctor/nguyen-tien-thanh", src: ntt, alt: "nguyen-tien-thanh", name: ' Bác sĩ Chuyên khoa II Nguyễn Tiến Thành', specialization: 'Da liễu thẩm mỹ' },
  { href: "/doctor/pham-van-bung", src: pvb, alt: "pham-van-bung", name: ' Tiến sĩ, Bác sĩ Phạm Văn Bùng', specialization: 'Ung bướu' },
  { href: "/doctor/le-thi-bich-ngoc", src: ltbn, alt: "le-thi-bich-ngoc", name: ' Bác sĩ Lê Thị Ngọc Bích', specialization: 'Hô hấp phổi' },
  { href: "/doctor/nguyen-thi-hoai-an", src: ntha, alt: "nguyen-thi-hoai-an", name: ' Phó Giáo sư, Tiến sĩ, Bác sĩ Nguyễn Thị Hoài An', specialization: 'Nhi khoa' },
  { href: "/doctor/ha-van-quyet", src: hvq, alt: "ha-van-quyet", name: ' Giáo sư, Tiến sĩ Hà Văn Quyết', specialization: 'Viêm gan' },
  { href: "/doctor/nguyen-thi-phuong-thao", src: ntpt, alt: "nguyen-thi-phuong-thao", name: ' Bác sĩ Chuyên khoa I Nguyễn Thị Phương Thảo', specialization: 'Siêu âm thai' },
  { href: "/doctor/le-xuan-tai", src: lxt, alt: "le-xuan-tai", name: ' Bác sĩ Lê Xuân Tài', specialization: 'Ngoại khoa' },
  { href: "/doctor/phan-van-hanh", src: pvh, alt: "phan-van-hanh", name: ' Bác sĩ Chuyên khoa II Phan Văn Hạnh', specialization: 'Nội soi tiêu hóa' },
  { href: "/doctor/nguyen-trong-hung", src: nth, alt: "nguyen-trong-hung", name: ' PGs.Ts. Bác sĩ Nguyễn Trọng Hưng', specialization: 'Sức khỏe tâm thần - Tư vấn tâm lý' },
  { href: "/doctor/tran-duc", src: td, alt: "tran-du", name: ' PGS. TS. BS Trần Đức', specialization: 'Thần tiết niệu' },
  { href: "/doctor/:doctorId", src: htv, alt: "huynh-the-vinh", name: ' BSCKII Huỳnh Thế Vinh', specialization: 'Chấn thương chỉnh hình' },
];



const filterDoctorsBySpecialty = (specialty) => {
  return doctors.filter(doctor => doctor.specialization.includes(specialty));
};

const DoctorList = ({ specialty }) => {
  const filteredDoctors = filterDoctorsBySpecialty(specialty);

  return (
    <div>
      <Navbar />
      <section className="doctor-list-container">
        <h2>{specialty}</h2>
        <div className="doctor-list">
          {filteredDoctors.map((doctor, index) => (
            <Link key={index} to={doctor.href} className="doctor-link">
              <div className="doctor-card">
                <img src={doctor.src} alt={doctor.alt} className="doctor-image" />
                <div className="doctor-details">
                  <h3>{doctor.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default DoctorList;
