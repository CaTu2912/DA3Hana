import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../dichvutoandien/Heard";
import Navbar from "../Navbar";
import Footer from "../footerr";
import "../assets/css/home.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

import sotxuathuyet from "../assets/img/xetnghiem/xn-sotxuathuyet.png";
import camcum from "../assets/img/xetnghiem/xn_cumsot.png";
import diung from "../assets/img/xetnghiem/xn_diung.png";
import gan from "../assets/img/xetnghiem/xn_gan.png";
import tongquat from "../assets/img/xetnghiem/xn_tongquat.png";
import gen from "../assets/img/xetnghiem/xn_gen.png";

import goitongquat from "../assets/img/Goixetnghiem/goitongquat.jpg";
import goicamcum from "../assets/img/Goixetnghiem/Goicamcum.jpg";
import goiDNA from "../assets/img/Goixetnghiem/GoiDNA.jpg";
import goigen from "../assets/img/Goixetnghiem/Goigen.jpg";
import goigan from "../assets/img/Goixetnghiem/goigan.jpg";
import goiungthunu from "../assets/img/Goixetnghiem/goinu.jpg";
import goisuydiduong from "../assets/img/Goixetnghiem/goisuydiduong.webp";
import goidiung from"../assets/img/Goixetnghiem/goidiung.jpg";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const goiNoiBat = [
    {
      title: "Gói xét nghiệm tổng quát",
      org: "Bệnh viện đa khoa IMS",
      price: "2.769.000đ",
      img: goitongquat,
      link: "/tq1",
    },
    {
      title: "Gói xét nghiệm cảm test nhanh ",
      org: "Bệnh viện đa khoa IMS",
      price: "350.000đ",
      img: goisuydiduong,
      link: "/c4",
    },
    {
      title: "Gói xét nghiệm tầm soát bệnh người trẻ",
      org: "Bệnh viện đa khoa IMS",
      price: "2.600.000đ",
      img: goiungthunu,
      link: "/tq3",
    },
    {
      title: "Gói xét nghiệm sốt xuất huyết cơ bản",
      org: "Bệnh viện đa khoa IMS",
      price: "569.000đ",
      img: goitongquat,
      link: "/01",
    },
    {
      title: "Gói xét nghiệm dị ứng ở da",
      org: "Bệnh viện đa khoa IMS",
      price: "100.000đ",
      img: goidiung,
      link: "/d1",
    },
    {
      title: "Gói xét nghiệm tầm soát chức năng gan",
      org: "Bệnh viện đa khoa IMS",
      price: "279.000đ",
      img: goigan,
      link: "/g1",
    },
    {
      title: "Gói xét nghiệm men gan",
      org: "Bệnh viện đa khoa IMS",
      price: "500.000đ",
      img: goigan,
      link: "/g2",
    },
    {
      title: "Gói xét nghiệm tầm soát cúm",
      org: "Bệnh viện đa khoa IMS",
      price: "850.000đ",
      img: goicamcum,
      link: "/c1",
    },
    {
      title: "Xét nghiệm ADN cơ bản",
      org: "Bệnh viện đa khoa IMS",
      price: "2.600.000đ",
      img: goiDNA,
      link: "/gen1",
    },
    {
      title: "Gói xét nghiệm Gen",
      org: "Bệnh viện đa khoa IMS",
      price: "5.200.000đ",
      img: goigen,
      link: "/gen2",
    },
  ];

  return (
    <div className="home-container">
      <Navbar />
      <Header />

      {/* Danh mục */}
      <section className="servicees-section">
        <h2 className="sectioon-title">Danh mục</h2>
        <div className="scroll-wrapper">
          <button className="scroll-button left" onClick={scrollLeft}>
            <ChevronLeft size={24} />
          </button>
          <div className="servicees-grid" ref={scrollRef}>
            <a href="/sotxuathuyet" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={sotxuathuyet} alt="Sốt xuất huyết" className="service-img" />
              </div>
              <h3>Sốt xuất huyết</h3>
            </a>
            <a href="/camcum" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={camcum} alt="Cảm cúm" className="service-img" />
              </div>
              <h3>Cảm cúm</h3>
            </a>
            <a href="/gan" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={gan} alt="Gan" className="service-img" />
              </div>
              <h3>Gan</h3>
            </a>
            <a href="/diung" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={diung} alt="Dị ứng" className="service-img" />
              </div>
              <h3>Dị ứng</h3>
            </a>
            <a href="/Gen" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={gen} alt="Gen" className="service-img" />
              </div>
              <h3>Gen</h3>
            </a>
            <a href="/tongquat" className="servicee-card">
              <div className="servicee-card-icon">
                <img src={tongquat} alt="Tổng quát" className="service-img" />
              </div>
              <h3>Tổng quát</h3>
            </a>
          </div>
          <button className="scroll-button right" onClick={scrollRight}>
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* Gói nổi bật */}
      <section className="highlight-section">
        <h2 className="section-title">Gói nổi bật</h2>
        <div className="highlight-grid">
          {goiNoiBat.map((item, index) => (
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
