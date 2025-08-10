import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import tq from "../assets/img/Goixetnghiem/goitongquat.jpg";
import tt from "../assets/img/xetnghiem/xn_tongquat.png"; // ảnh tổng quát

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiTongQuat = [
    {
      title: "Gói xét nghiệm tổng quát",
      org: "Bệnh viện đa khoa IMS",
      price: "2.769.000đ",
      img: tq,
      link: "/tq1",
    },
    {
      title: "Gói xét nghiệm tự chọn",
      org: "Bệnh viện đa khoa IMS",
      price: "1.600.000đ",
      img: tq,
      link: "/tq2",
    },
    {
      title: "Gói xét nghiệm tầm soát bệnh người trẻ",
      org: "Bệnh viện đa khoa IMS",
      price: "2.600.000đ",
      img: tq,
      link: "/tq3",
    },
    {
      title: "Gói xét nghiệm tầm soát bệnh tiểu đường",
      org: "Bệnh viện đa khoa IMS",
      price: "400.000đ",
      img: tq,
      link: "/tq4",
    },
    {
      title: "Gói xét nghiệm tầm soát tuyến giáp",
      org: "Bệnh viện đa khoa IMS",
      price: "395.000đ",
      img: tq,
      link: "/tq5",
    },
  ];

  return (
    <div className="home-container1">
      <Navbar />

      {/* Banner */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={tt} alt="Tổng quát" />
        </div>
        <div className="dengue-content">
          <h2>TỔNG QUÁT</h2>
          <p>
            Xét nghiệm tổng quát thường được chỉ định trong khám chữa bệnh vì nó giúp phát hiện nhiều bệnh lý (đặc biệt ở giai đoạn tiền lâm sàng)... 
          </p>

          {isExpanded && (
            <>
              <p><strong>Ai là người cần làm xét nghiệm tổng quát?</strong></p>
              <ul>
                <li>Mọi người nên xét nghiệm định kỳ 6-12 tháng/lần.</li>
                <li>Xét nghiệm tổng quát gồm: máu, nước tiểu, gan, thận, mỡ máu, tiểu đường...</li>
              </ul>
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
          {goiTongQuat.map((item, index) => (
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
