import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); // Hook điều hướng

    const handleForgotPassword = async () => {
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch("https://api-j69v.onrender.com/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ Email: email })
            });

            const data = await response.json();
            setMessage(data.message);

            // Nếu email tồn tại, chuyển đến trang thông báo thành công
            if (response.ok) {
                setTimeout(() => navigate("/check-email"), 2000);
            }
        } catch (error) {
            setMessage("Lỗi kết nối, vui lòng thử lại!");
        }

        setLoading(false);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-md w-96 text-center">
                <h2 className="text-2xl font-bold mb-4">Quên mật khẩu</h2>
                <p className="text-gray-600 mb-4">Nhập email để nhận liên kết đặt lại mật khẩu</p>

                {message && <p className="text-red-500 mb-2">{message}</p>}

                <input
                    type="email"
                    placeholder="Nhập email"
                    className="w-full p-2 border rounded-md mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button
                    onClick={handleForgotPassword}
                    className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
                    disabled={loading}
                >
                    {loading ? "Đang gửi..." : "Gửi yêu cầu"}
                </button>
            </div>
        </div>
    );
};

export default ForgotPassword;
