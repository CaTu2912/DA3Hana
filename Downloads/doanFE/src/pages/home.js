import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHospital, FaClipboardList, FaVial, FaBrain, FaTooth, FaProcedures } from "react-icons/fa";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Header from "../components/Header";
import Navbar from "../Navbar";
import Footerr from "../footerr";
import "../assets/css/home.css";
import chatBotImage from "../assets/img/gen41.gif";
import ChatPopup from "../components/ChatPopup";



const ITEMS_PER_PAGE = 4;

const Home = () => {
  const [specialties, setSpecialties] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentFacilityPage, setCurrentFacilityPage] = useState(1);
  const [isChatOpen, setIsChatOpen] = useState(false);

useEffect(() => {
  const fetchSpecialties = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log("Token hiện tại:", token); // <-- Thêm console.log token ở đây

      const res = await axios.get("http://localhost:5000/api/chuyenkhoa", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSpecialties(res.data);
    } catch (error) {
      console.error("Lỗi khi lấy chuyên khoa:", error);
    }
  };

  fetchSpecialties();
}, []);

  const totalPages = Math.ceil(specialties.length / ITEMS_PER_PAGE);
  

  const currentItems = specialties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const goToFacilityPage = (pageNumber) => {
    setCurrentFacilityPage(pageNumber);
  };

  return (
    <div className="home-container">
      <Navbar />
      <Header />

      {/* Dịch vụ toàn diện */}
     <section className="services-section">
  <h2 className="section-title">DỊCH VỤ TOÀN DIỆN</h2>
  <div className="services-grid">
    <a href="/Chuyenkhoa" className="service-card">
      <FaHospital size={40} color="#00aaff" />
      <h3>Khám chuyên khoa</h3>
    </a>
    <a href="/tongquat" className="service-card">
      <FaClipboardList size={40} color="#ffc107" />
      <h3>Khám tổng quát</h3>
    </a>
    <a href="/xetnghiem" className="service-card">
     <FaVial size={40} color="#dc3545" />
      <h3>Xét nghiệm y khoa</h3>
    </a>
    <a href="/suckhoetinhthan" className="service-card">
      <FaBrain size={40} color="#58585cff" />
      <h3>Sức khỏe tinh thần</h3>
    </a>
    <a href="/nhakhoa" className="service-card">
      <FaTooth size={40} color="#ffff" />
      <h3>Khám nha khoa</h3>
    </a>
    <a href="/phauthuat" className="service-card">
      <FaProcedures size={40} color="#61d3cdff" />
      <h3>Phẫu thuật</h3>
    </a>
  </div>
</section>
<h2 className="section-title">CHUYÊN KHOA</h2>
  <div className="view-more-container">
    <a href="/Chuyenkhoa" className="view-more-btn">Xem thêm</a>
  </div>

      {/* Chuyên khoa từ API */}
      <section className="specialty-section-ck">
        <div className="specialty-grid-ck">
          {currentItems.map((item, index) => (
            <a
              href={`/chuyenkhoa/${item.ten.toLowerCase().replace(/\s+/g, '-')}`}
              className="specialty-card-ck"
              key={index}
            >
              <img src={`http://localhost:5000/${item.hinhanh}`} alt={item.ten} />
              <h3>{item.ten}</h3>
            </a>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="pagination-controls">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
            <ChevronLeft size={10} />
          </button>
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => goToPage(index + 1)}
              className={currentPage === index + 1 ? "active" : ""}
            >
              {index + 1}
            </button>
          ))}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
            <ChevronRight size={10} />
          </button>
        </div>
      </section>
{/* Nút mở khung chat (hình động) */}
<img
  src={chatBotImage}
  alt="Chatbot"
  className="chatbot-float"
  onClick={() => window.location.href = "/ChatPopup"}
/>
{isChatOpen && <ChatPopup onClose={() => setIsChatOpen(false)} />}

      <Footerr />
    </div>
  );
};

export default Home;
