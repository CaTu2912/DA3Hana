import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Loại bỏ useSearchParams vì không cần token
import '../assets/css/ResetPassword.css';

const ResetPassword = () => {
    const [email, setEmail] = useState(""); // Thêm state cho email
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleResetPassword = async () => {
        setMessage("");

        // Kiểm tra dữ liệu đầu vào
        if (!email || !currentPassword || !newPassword || !confirmPassword) {
            setMessage("Vui lòng điền đầy đủ thông tin!");
            return;
        }

        // Kiểm tra mật khẩu mới và xác nhận mật khẩu
        if (newPassword !== confirmPassword) {
            setMessage("Mật khẩu mới và xác nhận mật khẩu không khớp, vui lòng kiểm tra lại!");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://127.0.0.1:5000/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, currentPassword, newPassword, confirmPassword }), // Gửi email thay vì token
            });

            const data = await response.json();
            setMessage(data.message);

            if (response.ok) {
                setTimeout(() => navigate("/home"), 2000);
            }
        } catch (error) {
            setMessage("Lỗi kết nối, vui lòng thử lại!");
        }

        setLoading(false);
    };

    return (
        <div className="container">
            <div className="card">
                <h2>ĐẶT LẠI MẬT KHẨU</h2>
                {/* <p>Vui lòng nhập thông tin bên dưới</p> */}
    
                {message && <p className="error-message">{message}</p>}
    
                <input
                    type="email"
                    placeholder="Email của bạn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
    
                <input
                    type="password"
                    placeholder="Mật khẩu được cấp"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                />
    
                <input
                    type="password"
                    placeholder="Mật khẩu mới"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
    
                <input
                    type="password"
                    placeholder="Xác nhận mật khẩu mới"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
    
                <button
                    onClick={handleResetPassword}
                    disabled={loading}
                >
                    {loading ? "Đang xử lý..." : "Đặt lại mật khẩu"}
                </button>
                <div className="login-link">
                <a href="/dangnhap">Đăng nhập</a>
                </div>
            </div>
        </div>
    ); 
};

export default ResetPassword;