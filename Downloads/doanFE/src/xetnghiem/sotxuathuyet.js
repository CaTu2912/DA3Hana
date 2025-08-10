import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import Gsotxuathuyet from "../assets/img/Goixetnghiem/Gsotxuathuyet.png";
import muoiIcon from "../assets/img/xetnghiem/xn-sotxuathuyet.png";

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const goiSXH = [
    {
      title: "Gói xét nghiệm sốt xuất huyết cơ bản",
      org: "Bệnh viện đa khoa IMS",
      price: "569.000đ",
      img: Gsotxuathuyet,
      link: "/01",
    },
    {
      title: "Gói xét nghiệm các loại sốt chưa rõ nguyên nhân",
      org: "Bệnh viện đa khoa IMS",
      price: "900.000đ",
      img: Gsotxuathuyet,
      link: "/02",
    },
    {
      title: "Gói xét nghiệm chuẩn sốt xuất huyết",
      org: "Bệnh viện đa khoa IMS",
      price: "560.000đ",
      img: Gsotxuathuyet,
      link: "/03",
    },
    {
      title: "Gói xét nghiệm theo dõi sốt xuất huyết cơ bản",
      org: "Bệnh viện đa khoa IMS",
      price: "400.000đ",
      img: Gsotxuathuyet,
      link: "/04",
    },
    {
      title: "Gói xét nghiệm tại IMS S",
      org: "Bệnh viện đa khoa IMS",
      price: "750.000đ",
      img: Gsotxuathuyet,
      link: "/05",
    },
  ];

  return (
    <div className="home-container1">
      <Navbar />

      {/* Banner */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={muoiIcon} alt="Muỗi sốt xuất huyết" />
        </div>
        <div className="dengue-content">
          <h2>SỐT XUẤT HUYẾT</h2>
          <p>
            Hiện nay, đợt dịch sốt xuất huyết đang diễn ra phức tạp. Với những dấu hiệu khá giống với bệnh cảm cúm nên cần phải thực hiện xét nghiệm để xác định đúng bệnh và có biện pháp điều trị phù hợp, kịp thời.
          </p>

          {isExpanded && (
            <>
              <p>
                Nếu bạn đang cần kiểm tra mình có đang bị cảm, sốt xuất huyết không, hãy tham khảo những gói xét nghiệm của IMS.
              </p>
              <p><strong>Lợi ích của dịch vụ đặt lịch xét nghiệm qua IMS</strong></p>
              <ul>
                <li>Đảm bảo an toàn: Xét nghiệm tại nhà giúp bạn hạn chế đi lại và tiếp xúc đông người.</li>
                <li>Đặt lịch dễ dàng: Khách hàng chủ động sắp xếp thời gian, địa điểm lấy mẫu.</li>
                <li>Trả kết quả nhanh chóng, đúng hẹn qua điện thoại, email, chuyển phát nhanh bản cứng.</li>
                <li>Quy trình xét nghiệm đảm bảo theo quy định Bộ Y tế.</li>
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
          {goiSXH.map((item, index) => (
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
