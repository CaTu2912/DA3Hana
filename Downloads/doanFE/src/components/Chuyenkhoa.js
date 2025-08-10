import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import "../assets/css/cosoyte.css";
import Footer from "../footerr";


const Chuyenkhoa = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/chuyenkhoa");
        setData(res.data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách chuyên khoa:", error);
      }
    };

    fetchSpecialties();
  }, []);

  return (
    <div className="home-container">
      <Navbar />
      <section className="specialty-section">
        <div className="specialty-grid">
          {data.map((ck, index) => (
            <a
              href={`/chuyenkhoa/${ck.ten.toLowerCase().replace(/\s/g, '')}`}
              key={index}
              className="specialty-card-c"
            >
              <img src={`http://localhost:5000/${ck.hinhanh}`} alt={ck.ten} />
              <p>{ck.ten}</p>
            </a>
          ))}
        </div>
      </section>
           <Footer />
    </div>
  );
};

export default Chuyenkhoa;
