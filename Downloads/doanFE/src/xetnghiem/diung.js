import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import "../assets/css/home.css";

import diung from "../assets/img/Goixetnghiem/goidiung.jpg";
import icdiung from "../assets/img/xetnghiem/xn_diung.png"; // ảnh dị ứng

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

  const goiXetNghiem = [
    {
      title: "Gói xét nghiệm dị ứng ở da",
      org: "Bệnh viện đa khoa IMS",
      price: "100.000đ",
      img: diung,
      link: "/d1"
    },
    {
      title: "Gói xét nghiệm IMS S",
      org: "Bệnh viện đa khoa IMS",
      price: "400.000đ",
      img: diung,
      link: "/d2"
    },
    {
      title: "Gói xét nghiệm viêm da cấp tính",
      org: "Bệnh viện đa khoa IMS",
      price: "350.000đ",
      img: diung,
      link: "/d3"
    },
    {
      title: "Gói xét nghiệm, soi da IMS",
      org: "Bệnh viện đa khoa IMS",
      price: "540.000đ",
      img: diung,
      link: "/d4"
    },
    {
      title: "Gói xét nghiệm, soi da do viêm cấp nặng",
      org: "Bệnh viện đa khoa IMS",
      price: "900.000đ",
      img: diung,
      link: "/d5"
    }
  ];

  return (
    <div className="home-container1">
      <Navbar />

      {/* Phần banner dị ứng */}
      <div className="dengue-banner">
        <div className="dengue-icon">
          <img src={icdiung} alt="Dị ứng" />
        </div>
        <div className="dengue-content">
          <h2>DỊ ỨNG</h2>
          <p>
            Hiện nay, nhiều người gặp phải tình trạng dị ứng với nhiều nguyên nhân khác nhau. Biết được bản thân dị ứng với những yếu tố nào sẽ giúp bạn chủ động phòng tránh được tình huống dị ứng ảnh hưởng tới sức khỏe, thẩm mỹ. Với công nghệ hiện đại, các dịch vụ xét nghiệm có thể phát hiện bạn có đang dị ứng với:
          </p>
          <p>
            Bụi nhà, Lông mèo, chó, Lòng trắng trứng, Sữa bò, Gián, Đậu phộng, Lúa mì, Cua, Tôm, Cá thu, Đào, Táo, Cá ngừ/ cá hồi, Tôm hùm, Thịt lợn/ heo, Thịt bò, Thịt gà. Dưới đây là danh sách gói xét nghiệm dị ứng, bạn có thể tham khảo để đưa ra lựa chọn phù hợp.
          </p>
        </div>
      </div>

      {/* GÓI NỔI BẬC */}
      <section className="highlight-section">
        <h2 className="section-title">GÓI NỔI BẬC</h2>
        <div className="highlight-grid">
          {goiXetNghiem.map((item, index) => (
            <div className="highlight-card" key={index} onClick={() => navigate(item.link)} style={{ cursor: "pointer" }}>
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
