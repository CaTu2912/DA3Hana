import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; // Thêm dòng này để điều hướng
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import bs1 from "../assets/img/bacsi/nvly.jpg";
import bs2 from "../assets/img/bacsi/davu.jpg";
import bs3 from "../assets/img/bacsi/bstaiantri.png";
import bs4 from "../assets/img/bacsi/bshuynhthevinh.jpg";
import bs5 from "../assets/img/bacsi/lequoctu.png";
import gan from "../assets/img/phauthuat/ICONPHAUTHUAT.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate(); // Hook điều hướng

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiXetNghiemGan = [
    {
      title: "Bác sĩ Châu Anh Bùi",
      org: "Phẩu thuạt nam học",
      price: "1.900.000đ",
      img: bs1,
      link: "/nhakhoa/bs1",
    },
    {
      title: "Bác sĩ Vũ Văn An",
      org: "Phẩu thuật thận-tiết niệu",
      price: "5.600.000đ",
      img: bs2,
      link: "/nhakhoa/bs2",
    },
    {
      title: "Bác sĩ Lê Ngọc Tú Quỳnh",
      org: "Phẫu thuật mắt",
      price: "15.000.000đ",
      img: bs3,
      link: "/nhakhoa/bs3",
    },
    {
      title: "Thạc sĩ, Bác sĩ Nguyễn Trung Nhân",
      org: "Phẫu thuật tuyến giáp ",
      price: "8.000.000đ",
      img: bs4,
      link: "/nhakhoa/bs4",
    },
    {
      title: "Bác sĩ Lê Thị Bé Hiền",
      org: "Phẫu thuật tay-mũi-họng",
      price: "10.000.000đ",
      img: bs5,
      link: "/nhakhoa/bs5",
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
          <h2>PHẨU THUẬT</h2>
          <p>
            Các giáo sư, bác sĩ uy tín đầu với nhiều kinh nghiệm.
          </p>
          <p>
          Cơ sở thiết bị hiện đại, và đội ngũ y bác sĩ tận tình.
          </p>
          {isExpanded && (
            <>
              <p><strong>Bác sĩ-TThạc sĩ-Tiến sĩ trong các lĩnh vực:</strong></p>
                <p>Phẩu thuạt nam học</p>
                <p>Phẩu thuật thận-tiết niệu</p>
                <p>Phẫu thuật mắt</p>
                <p>Phẫu thuật tuyến giáp </p>
                <p>Phẫu thuật tay-mũi-họng</p>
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
