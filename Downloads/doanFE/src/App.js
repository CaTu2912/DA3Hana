
import { useState } from "react";
import {Navigate, BrowserRouter as Router, Routes, Route } from "react-router-dom";
import QuanliBS from "./admin/QuanliBS";
import QuanliCK from "./admin/QuanliCK";
import Bacsi from "./admin/Bacsi";
import Sotxuathuyet from "./xetnghiem/sotxuathuyet";
import Home from "./pages/home";
import ProfilePage from "./pages/ProfilePage";
import About from "./pages/About";
import Dangnhap from "./pages/Dangnhap";
import QuenMK from "./pages/QuenMK";
import Dangki from "./pages/Dangki";
import Hotrovien from "./admin/hotrovien";
import ResetPassword from "./pages/resetpassword";
import ForgotPassword from "./pages/ForgotPassword";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Footerr from "./footerr";
import VerifyPage from "./VerifyPage";
import LichSuHen from "./pages/Lichsuhen";
import AdminDashboard from "./pages/miner";
import AppointmentDetails from "./pages/AppointmentDetails";
import Dsdoctor from "./components/list";
import Chuyenkhoa from "./components/Chuyenkhoa";
import DoctorList from "./pages/doctorlist";
import Maulichhen from './components/maudatlichhen';
import ChatApp from './components/ChatPopup';
import Xetnghiem from "./dichvutoandien/xetnghiem";
import Camcum from "./xetnghiem/camcum"
import Diung from "./xetnghiem/diung";
import Gan from "./xetnghiem/gan";
import Gen from "./xetnghiem/gen";
import Sxh1 from "./goisotxuathuyet/sxh1";
import Sxh2 from "./goisotxuathuyet/sxh2";
import Sxh3 from "./goisotxuathuyet/sxh3";
import Sxh4 from "./goisotxuathuyet/sxh4";
import Sxh5 from "./goisotxuathuyet/sxh5";
import C1 from "./goicam/c1";
import C2 from "./goicam/c2";
import C3 from "./goicam/c3";
import C4 from "./goicam/c4";
import C5 from "./goicam/c5";
import G1 from "./gan/g1";
import G2 from "./gan/g2";
import G3 from "./gan/g3";
import G4 from "./gan/g4";
import G5 from "./gan/g5";
import D1 from "./diung/d1";
import D2 from "./diung/d2";
import D3 from "./diung/d3";
import D4 from "./diung/d4";
import D5 from "./diung/d5";
import Gen1 from "./gen/gen1";
import Gen2 from "./gen/gen2";
import Gen3 from "./gen/gen3";
import Gen4 from "./gen/gen4";
import Gen5 from "./gen/gen5";
import Tq1 from "./tongquat/tq1";
import Tq2 from "./tongquat/tq2";
import Tq3 from "./tongquat/tq3";
import Tq4 from "./tongquat/tq4";
import Tq5 from "./tongquat/tq5";
import Nhakhoa from "./nhakhoa/nhakhoa";
import Bs1 from "./nhakhoa/bs1";
import Bs2 from "./nhakhoa/bs2";
import Bs3 from "./nhakhoa/bs3";
import Bs4 from "./nhakhoa/bs4";
import Bs5 from "./nhakhoa/bs5";
import Sk1 from "./suckhoetinhthan/sk1";
import Sk2 from "./suckhoetinhthan/sk2";
import Sk3 from "./suckhoetinhthan/sk3";
import Sk4 from "./suckhoetinhthan/sk4";
import Sk5 from "./suckhoetinhthan/sk5";
import Phauthuat from "./phauthuat/phauthuat";
import Sktt from "./suckhoetinhthan/suckhoetinhthan";
import Tongquat from "./xetnghiem/tongquat";
import PaymentPage from "./components/PaymentPage";
import ThemBs from "./admin/ThemBs";
import Sidebae from "./admin/Sidebar";
import Thongke from "./admin/Thongke";
import ThemBacsiPage from "./admin/ThemBacsiPage";
import LgModal from "./components/lgModal"
import PaymentSuccess from "./components/PaymentSuccess" 
import EditAppointment from "./components/edit"
import Thongtinbacsi from "./components/ThongtinBs";
import Themchuyenkhoa from "./admin/Themchuyenkhoa";
import DsBsTheoCK from "./components/DsBsTheoCK";
import Dsbacsi from "./admin/Dsbacsi";
import Lichsuhen from "./admin/Lichsuhen";
import SuaDsBacsi from "./admin/SuaBacsi";
import Dklichlam from "./admin/Dklichlam";
const App = () => {
  const [tendn, settendn] = useState(null); // Lưu trạng thái đăng nhập
  return (
    <Router>
      <Routes>
        <Route path="/Dangki" element={<Dangki />} />
        <Route path="/AppointmentDetails" element={<AppointmentDetails />} />
        <Route path="/ThemBs" element={<ThemBs />} />
        <Route path="/" element={<Home />} />
        <Route path="/ProfilePage" element={<ProfilePage />} />
        <Route path="/Navbar" element={<Navbar />} />
        <Route path="/VerifyPage" element={<VerifyPage/>} />
        <Route path="/chuyenkhoa" element={<Chuyenkhoa />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/ChatPopup" element={<ChatApp />} /> 
        <Route path="/maulichhen/:id" element={<Maulichhen />} />  
        <Route path="/maulichhen" element={<Maulichhen />} />      
        <Route path="/Lichsuhen" element= {< LichSuHen/>} />
        <Route path="/listlist" element={< Dsdoctor />} />    
        <Route path="/Sidebae" element={<Sidebae />} />
        <Route path="/Thongke" element={<Thongke />} />
        <Route path="/hotrovien" element={<Hotrovien />} />
        <Route path="/appointment/:id" element= {< AppointmentDetails/>} />
        <Route path="/Dangnhap" element={<Dangnhap />} />
        <Route path="/Quenmatkhau" element={<QuenMK />} />
        <Route path="/doctorList" element={<DoctorList />} />
        <Route path="/Footer" element={<Footer />} />   
        <Route path="/footerr" element={<Footerr />} />       
        <Route path="/xetnghiem" element={<Xetnghiem  />} />       
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/miner" element={<AdminDashboard />} />
        <Route path="/PaymentPage" element={<PaymentPage />} />
        {/* <Route path="/VNPayReturn" element={<VNPayReturn />} /> */}
        <Route path="/ThemBacsiPage" element={<ThemBacsiPage />} />
        <Route path="/lgModal" element={<LgModal />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/appointment/edit/:id" element={<EditAppointment />} />
        <Route path="/doctor/:id" element={<Thongtinbacsi />} />
        <Route path="/themchuyenkhoa" element={<Themchuyenkhoa />} />
        <Route path="/chuyenkhoa/:ten" element={<DsBsTheoCK />} />
        <Route path="/dsbacsi" element={<Dsbacsi />} />
        <Route path="/edit-doctor/:id" element={<SuaDsBacsi />} />
        <Route path="/quanliBS" element={<QuanliBS />} />
        <Route path="/quanliCK" element={<QuanliCK />} />
        <Route path="/Bacsi" element={<Bacsi />} />
        <Route path="/sotxuathuyet" element={<Sotxuathuyet />} />
        <Route path="/camcum" element={<Camcum />} />
        <Route path="/gan" element={<Gan />} />
        <Route path="/diung" element={<Diung />} />
        <Route path="/Gen" element={<Gen />} />
        <Route path="/tongquat" element={<Tongquat />} />
        <Route path="/01" element={<Sxh1 />} />
        <Route path="/02" element={<Sxh2 />} />
        <Route path="/03" element={<Sxh3 />} />
        <Route path="/04" element={<Sxh4 />} />
        <Route path="/05" element={<Sxh5 />} />
        <Route path="/c1" element={<C1 />} />
        <Route path="/c2" element={<C2 />} />
        <Route path="/c3" element={<C3 />} />
        <Route path="/c4" element={<C4 />} />
        <Route path="/c5" element={<C5 />} />
        <Route path="/g1" element={<G1 />} />
        <Route path="/g2" element={<G2 />} />
        <Route path="/g3" element={<G3 />} />
        <Route path="/g4" element={<G4 />} />
        <Route path="/g5" element={<G5 />} />
        <Route path="/d1" element={<D1 />} />
        <Route path="/d2" element={<D2 />} />
        <Route path="/d3" element={<D3 />} />
        <Route path="/d4" element={<D4 />} />
        <Route path="/d5" element={<D5 />} />
        <Route path="/gen1" element={<Gen1 />} />
        <Route path="/gen2" element={<Gen2 />} />
        <Route path="/gen3" element={<Gen3 />} />
        <Route path="/gen4" element={<Gen4 />} />
        <Route path="/gen5" element={<Gen5 />} />
        <Route path="/tq1" element={<Tq1 />} />
        <Route path="/tq2" element={<Tq2 />} />
        <Route path="/tq3" element={<Tq3 />} />
        <Route path="/tq4" element={<Tq4 />} />
        <Route path="/tq5" element={<Tq5 />} />
        <Route path="/nhakhoa" element={<Nhakhoa />} />
        <Route path="/nhakhoa/bs1" element={<Bs1 />} />
        <Route path="/nhakhoa/bs2" element={<Bs2 />} />
        <Route path="/nhakhoa/bs3" element={<Bs3 />} />
        <Route path="/nhakhoa/bs4" element={<Bs4 />} />
        <Route path="/nhakhoa/bs5" element={<Bs5 />} />
        <Route path="/suckhoetinhthan/sk1" element={<Sk1 />} />
        <Route path="/suckhoetinhthan/sk2" element={<Sk2 />} />
        <Route path="/suckhoetinhthan/sk3" element={<Sk3 />} />
        <Route path="/suckhoetinhthan/sk4" element={<Sk4 />} />
        <Route path="/suckhoetinhthan/sk5" element={<Sk5 />} />
        <Route path="/suckhoetinhthan" element={<Sktt />} />
        <Route path="/phauthuat" element={<Phauthuat />} />
        <Route path="/lichsuhenls" element={<Lichsuhen />} />
         <Route path="/lichlam" element={<Dklichlam />} />
      </Routes>
    </Router>
  );
};

export default App;