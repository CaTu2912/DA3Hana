import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import Goicamcum from "../assets/img/Goixetnghiem/Goicamcum.jpg";
import camcum from "../assets/img/xetnghiem/xn_cumsot.png"; // ảnh muỗi

const Xetnghiem = () => {
  const scrollRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="home-container1">
      <Navbar />

      {/* Phần banner cảm cúm */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={camcum} alt="camcum" />
        </div>
        <div className="dengue-content">
          <h2>CẢM CÚM</h2>
          <p>
            Hiện nay, các đợt dịch về cúm A, cúm B, sốt xuất huyết... đang diễn ra phức tạp. Với những bệnh này thường có những dấu hiệu khá giống nhau nên cần phải thực hiện xét nghiệm để xác định đúng bệnh và có biện pháp điều trị phù hợp, kịp thời.
          </p>

          {isExpanded && (
            <>
              <p><strong>Lợi ích của dịch vụ đặt lịch xét nghiệm qua IMS</strong></p>
              <ul>
                <li>Đảm bảo an toàn: Xét nghiệm tại nhà giúp bạn hạn chế đi lại và tiếp xúc đông người, lây nhiễm trong cộng đồng.</li>
                <li>Đặt lịch dễ dàng: Khách hàng chủ động sắp xếp thời gian, địa điểm lấy mẫu.</li>
                <li>Trả kết quả nhanh chóng, đúng hẹn: Thông báo kết quả qua điện thoại, email và chuyển phát nhanh bản cứng.</li>
                <li>Quy trình xét nghiệm đảm bảo, tuân thủ theo quy định của Bộ Y tế.</li>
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
          {[
            {
              title: "Gói xét nghiệm tầm soát cúm",
              org: "Bệnh viện đa khoa IMS",
              price: "850.000đ",
              img: Goicamcum,
              link: "/c1"
            },
            {
              title: "Gói xét nghiệm các loại sốt-cảm chưa rõ nguyên nhân",
              org: "Bệnh viện đa khoa IMS",
              price: "300.000đ",
              img: Goicamcum,
              link: "/c2"
            },
            {
              title: "Gói xét nghiệm chuẩn",
              org: "Bệnh viện đa khoa IMS",
              price: "250.000đ",
              img: Goicamcum,
              link: "/c3"
            },
            {
              title: "Gói xét nghiệm theo dõi sốt - cảm",
              org: "Bệnh viện đa khoa IMS",
              price: "200.000đ",
              img: Goicamcum,
              link: "/c4"
            },
            {
              title: "Gói xét nghiệm test nhanh",
              org: "Bệnh viện đa khoa IMS",
              price: "350.000đ",
              img: Goicamcum,
              link: "/c5"
            }
          ].map((item, index) => (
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
