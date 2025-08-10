import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import DNA from "../assets/img/Goixetnghiem/GoiDNA.jpg";
import gen from "../assets/img/xetnghiem/xn_gen.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiXetNghiemGen = [
    {
      title: "Xét nghiệm ADN cơ bản",
      org: "Bệnh viện đa khoa IMS",
      price: "2.600.000đ",
      img: DNA,
      link: "/gen1",
    },
    {
      title: "Gói xét nghiệm Gen",
      org: "Bệnh viện đa khoa IMS",
      price: "5.200.000đ",
      img: DNA,
      link: "/gen2",
    },
    {
      title: "Gói xét nghiệm ADN trước sinh",
      org: "Bệnh viện đa khoa IMS",
      price: "1.200.000đ",
      img: DNA,
      link: "/gen3",
    },
    {
      title: "Gói xét nghiệm ADN trước sinh - Gói nhanh",
      org: "Bệnh viện đa khoa IMS",
      price: "1.680.000đ",
      img: DNA,
      link: "/gen4",
    },
    {
      title: "Gói xét nghiệm ADN ID",
      org: "Bệnh viện đa khoa IMS",
      price: "2.000.000đ",
      img: DNA,
      link: "/gen5",
    },
  ];

  return (
    <div className="home-container1">
      <Navbar />

      {/* Banner Gen */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={gen} alt="Gen" />
        </div>
        <div className="dengue-content">
          <h2>GEN</h2>
          <p>
            Xét nghiệm Gen là một trong những xét nghiệm hiện đại giúp ích rất nhiều cho nền y học. Thông thường xét nghiệm Gen được sử dụng trong các trường hợp:
          </p>
          {isExpanded && (
            <>
              <p>Xác định mối quan hệ huyết thống</p>
              <p>Xét nghiệm gen tiền hôn nhân</p>
              <p>Sàng lọc trước sinh</p>
              <p>Xác định nguy cơ mắc các bệnh ung thư</p>
              <p>
                Hiện nay, việc xét nghiệm Gen không còn khó khăn và tốn quá nhiều chi phí như trước bởi các đơn vị đã cập nhật công nghệ để đáp ứng nhu cầu của người dân. Nếu bạn đang có nhu cầu, có thể tham khảo các gói xét nghiệm Gen dưới đây.
              </p>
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
          {goiXetNghiemGen.map((item, index) => (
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
