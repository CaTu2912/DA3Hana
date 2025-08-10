import React from "react";
import "../assets/css/Header.css";

const Header = () => {
  return (
    <header className="header-container">
      <div className="overlayy">
        <h1>
          NỀN TẢNG Y TẾ CHĂM SÓC TOÀN DIỆN
          <br />
          ĐẶT KHÁM DỄ DÀNG
        </h1>
      </div>

      <div className="search-box">
        {/* <input type="text" placeholder="Tìm kiếm thông tin" />
        <button className="search-btn">🔍</button> */}
      </div>
      <div className="menu"></div>
    </header>
  );
};

export default Header;
