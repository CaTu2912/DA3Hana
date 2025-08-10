import React from "react";
import Logo from "./assets/img/Loggo.jpg";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaLock, FaFileAlt, FaFacebookF, FaInstagram } from "react-icons/fa"; // Importing additional social media icons
import zaloIcon from '../src/assets/img/zalo-icon.png'; // Đảm bảo đường dẫn đúng
import "../src/assets/css/Footer.css"; 

const Footer = () => {
    return (
      <footer className="footer">     
        <div className="footer-content">      
        <a href="/" className="logoo">
  <img src={Logo} alt="My Doctors Logo" className="logoo-image" />
</a>

          <ul className="footer-links">
            <li><Link to="/about"><FaPhoneAlt /> Hotline: 099925009</Link></li>
            <li><Link to="/privacy"><FaLock /> Chính sách bảo mật</Link></li>
            <li><Link to="/contact"> <FaFileAlt /> Điều khoản sử dụng</Link></li>
          </ul>
          <div className="social-media-links">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"className="facebook">
                <FaFacebookF /> {/* Facebook icon */}
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"className="instagram">
                <FaInstagram /> {/* Instagram icon */}
              </a>          
              <a href="https://zalo.me" target="_blank" rel="noopener noreferrer"className="zalo">
                <img src={zaloIcon} alt="Zalo" style={{ width: '24px', height: '24px' , backgroundImage: 'white'}} />
              </a>

            </div>
        </div>
      </footer>
    );
};
export default Footer;