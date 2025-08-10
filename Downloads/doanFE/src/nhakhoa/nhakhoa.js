import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; // Thêm dòng này để điều hướng
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import bs1 from "../assets/img/bacsi/bsnga.jpg";
import bs2 from "../assets/img/bacsi/bsthanh.png";
import bs3 from "../assets/img/bacsi/bsphuongthao.jpg";
import bs4 from "../assets/img/bacsi/gshavanquyet.jpg";
import bs5 from "../assets/img/bacsi/ntthanh.jpg";
import gan from "../assets/img/nhakhoa/iconnhakhoa.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate(); // Hook điều hướng

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiXetNghiemGan = [
    {
      title: "Bác sĩ Chuyên khoa I Trần Thị Mỹ Nga",
      org: "Nhổ răng",
      price: "150.000đ",
      img: bs1,
      link: "/nhakhoa/bs1",
    },
    {
      title: "Bác sĩ Đỗ Hải Đăng",
      org: "Trám răng",
      price: "350.000đ",
      img: bs2,
      link: "/nhakhoa/bs2",
    },
    {
      title: "Bác sĩ Lê Ngọc Quỳnh",
      org: "Điều trị các tình trạng viêm lợi",
      price: "100.000đ",
      img: bs3,
      link: "/nhakhoa/bs3",
    },
    {
      title: "Thạc sĩ, Bác sĩ Nguyễn Trung Khánh",
      org: "Trồng răng sứ",
      price: "1.500.000đ",
      img: bs4,
      link: "/nhakhoa/bs4",
    },
    {
      title: "Bác sĩ Chuyên khoa I Lê Thị Hiền",
      org: "Tẩy trắng răng, lấy vôi răng",
      price: "600.000đ",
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
          <h2>NHA KHOA</h2>
          <p>
            Các chuyên gia có quá trình đào tạo bài bản, nhiều năm kinh nghiệm và khám, điều trị các bệnh lý nha khoa và răng thẩm mỹ tại Hà Nội.
          </p>
          <p>
           Các bác sĩ đã hoặc đang công tác tại các bệnh viện, phòng khám nha khoa uy tín, với các trang thiết bị hiện đại.
          </p>
          {isExpanded && (
            <>
              <p><strong>Khám tư vấn, điều trị các bệnh lý về răng, làm răng thẩm mỹ</strong></p>
              <p>Nhổ răng</p>
              <p>Hàn răng</p>
              <p>Điều trị tủy</p>
              <p>Điều trị Viêm nha chu</p>
              <p>Bọc răng sứ</p>
              <p>Làm răng giả.</p>
              <p>Dán sứ Veneer</p>
              <p>Niềng răng (nắn chỉnh răng)</p>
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
