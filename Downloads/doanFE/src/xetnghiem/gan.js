import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; // Thêm dòng này để điều hướng
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import ggan from "../assets/img/Goixetnghiem/goigan.jpg";
import gan from "../assets/img/xetnghiem/xn_gan.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate(); // Hook điều hướng

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiXetNghiemGan = [
    {
      title: "Gói xét nghiệm tầm soát chức năng gan",
      org: "Bệnh viện đa khoa IMS",
      price: "279.000đ",
      img: ggan,
      link: "/g1",
    },
    {
      title: "Gói xét nghiệm men gan",
      org: "Bệnh viện đa khoa IMS",
      price: "500.000đ",
      img: ggan,
      link: "/g2",
    },
    {
      title: "Gói xét nghiệm viêm gan B",
      org: "Bệnh viện đa khoa IMS",
      price: "250.000đ",
      img: ggan,
      link: "/g3",
    },
    {
      title: "Gói xét nghiệm viêm gan A,B,C",
      org: "Bệnh viện đa khoa IMS",
      price: "500.000đ",
      img: ggan,
      link: "/g4",
    },
    {
      title: "Gói xét nghiệm ung thư gan",
      org: "Bệnh viện đa khoa IMS",
      price: "1.500.000đ",
      img: ggan,
      link: "/g5",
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
          <h2>GAN</h2>
          <p>
            Gan là bộ phận đảm nhận hơn 500 chức năng, vì vậy việc kiểm tra, theo dõi chức năng gan là việc rất quan trọng và phải tiến hành thường xuyên.
            Xét nghiệm kiểm tra chức năng gan giúp:
          </p>
          <p>
            Phát hiện sớm dấu hiệu tổn thương gan do tác nhân từ chế độ sinh hoạt, ăn uống, virus...
            Chẩn đoán và xác định nguyên nhân làm suy giảm chức năng gan để có phương án điều trị kịp thời.
          </p>
          {isExpanded && (
            <>
              <p>Phát hiện những bệnh nguy hiểm như xơ gan, ung thư gan,… Những đối tượng cần xét nghiệm kiểm tra chức năng gan:</p>
              <p>Người uống nhiều rượu bia.</p>
              <p>Người có bệnh/tiền sử bệnh gan</p>
              <p>Người bị rối loạn chức năng gan, mắc bệnh túi mật, tiểu đường, cao huyết áp,…</p>
              <p>Người đang theo dõi mức độ tổn thương gan do virus gây: Virus viêm gan B, C…</p>
              <p>Người cần theo dõi tác dụng phụ một số thuốc ảnh hưởng đến gan</p>
              <p>Bạn có thể chủ động thực hiện xét nghiệm chức năng gan với các gói khám dưới đây.</p>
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
