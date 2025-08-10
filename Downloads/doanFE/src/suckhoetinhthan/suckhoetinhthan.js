import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; // Thêm dòng này để điều hướng
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import bs1 from "../assets/img/bacsi/tsbsckiiphamvanbung.jpg";
import bs2 from "../assets/img/bacsi/pgstranduc.png";
import bs3 from "../assets/img/bacsi/pgsnguyentronghung.jpg";
import bs4 from "../assets/img/bacsi/pgshoaian.jpg";
import bs5 from "../assets/img/bacsi/pbnguyen.jpg";
import gan from "../assets/img/tamthan/iconthanthan.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate(); // Hook điều hướng

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiXetNghiemGan = [
    {
      title: "Bác sĩ Trần Ánh Tuyết",
      org: "Tư vấn, điều trị các bệnh về tâm lý",
      price: "500.000đ",
      img: bs1,
      link: "/suckhoetinhthan/sk1",
    },
    {
      title: "Bác sĩ Vũ Văn An",
      org: "Khám điều trị các bệnh lí: Mất ngủ, rối loạn lo âu, ảo giác, rối loạn lưỡng cực",
      price: "350.000đ",
      img: bs2,
      link: "/suckhoetinhthan/sk2",
    },
    {
      title: "Bác sĩ Lê Ngọc Tú Quỳnh",
      org: "Tư vấn điều trị các tình trạng căng thẳng stress, trầm cảm",
      price: "200.000đ",
      img: bs3,
      link: "/suckhoetinhthan/sk3",
    },
    {
      title: "Thạc sĩ, Bác sĩ Nguyễn Trung Nhân",
      org: "Tư vấn điều trị chứng sợ xã hội",
      price: "800.000đ",
      img: bs4,
      link: "/suckhoetinhthan/sk4",
    },
    {
      title: "Bác sĩ Lê Thị Bé Hiền",
      org: "Khám chuẩn đoán sơ bộ",
      price: "200.000đ",
      img: bs5,
      link: "/suckhoetinhthan/sk5",
    },
  ];

  return (
    <div className="home-container1">
      <Navbar />

      {/* Banner GAN */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={gan} alt="Gan" />
        </div>
        <div className="dengue-content">
          <h2>SỨC KHỎE TINH THẦN</h2>
          <p>
            Các giáo sư, bác sĩ uy tín đầu ngành chuyên khoa Sức khỏe tâm thần đã và đang công tác tại các bệnh viện lớn như: Bệnh viện Tâm thần Trung ương, Bệnh viện Chợ Rẫy, Bệnh viện Lão khoa...
          </p>
          <p>
           Được nhà nước công nhận các danh hiệu Thầy thuốc nhân dân, thầy thuốc ưu tú, bác sĩ cao cấp.
          </p>
          {isExpanded && (
            <>
              <p><strong>Bác sĩ khám-tư vấn- điều trị</strong></p>
                <p>Mất ngủ, Rối loạn giấc ngủ</p>
                <p>Trầm cảm, Căng thẳng, stress</p>
                <p>Tâm thần phân liệt, Bệnh hoang tưởng</p>
                <p>Rối loạn cảm xúc , Rối loạn căng thẳng sau chấn thương tâm lý </p>
                <p>Rối loạn lo âu, Rối loạn lưỡng cực, Rối loạn nhân cách</p>
                <p>Tư vấn và tạo điều kiện cho bệnh nhân tái thích ứng xã hội</p>
            </>
          )}
          <button className="toggle-button" onClick={toggleExpand}>
            {isExpanded ? "Ẩn bớt" : "Xem thêm"}
          </button>
        </div>
      </div>

      {/* GÓI NỔI BẬC */}
      <section className="highlight-section">
        <h2 className="section-title">GÓI NỔI BẬC</h2>
        <div className="highlight-grid">
          {goiXetNghiemGan.map((item, index) => (
            <div
              className="highlight-card"
              key={index}
              onClick={() => navigate(item.link)}
              style={{ cursor: "pointer" }}
            >
              <img src={item.img} alt={item.title} className="highlight-img" />
              <div className="highlight-content">
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-org">{item.org}</p>
                <p className="highlight-price">
                  Giá: <strong>{item.price}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Xetnghiem;
