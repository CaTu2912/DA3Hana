const TaiKhoan = require('../models/TaiKhoan');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require("nodemailer");
const crypto = require('crypto'); // Thêm module crypto để tạo mật khẩu ngẫu nhiên
require('dotenv').config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
    tls: {
        rejectUnauthorized: false,
    },
});

// Đăng nhập tài khoản
const login = async (req, res) => {
    try {
        const { TenDN, Matkhau } = req.body;
        const user = await TaiKhoan.findOne({ TenDN });
        if (!user) return res.status(400).json({ message: "Tên đăng nhập không tồn tại!" });
        if (!user.isVerified) {
            return res.status(403).json({ message: "Tài khoản chưa được xác nhận. Vui lòng kiểm tra email!" });
        }
        const isMatch = await bcrypt.compare(Matkhau, user.Matkhau);
        if (!isMatch) return res.status(400).json({ message: "Mật khẩu không chính xác!" });
        const token = jwt.sign({ id: user._id, role: user.QuyenTK, email: user.Email }, process.env.JWT_SECRET, { expiresIn: "1h" });
       // Gửi token qua cookie (httpOnly để bảo mật hơn)
       res.cookie("token", token, {
        httpOnly: true,
        // secure: false,
        secure: process.env.NODE_ENV === "production", // chỉ HTTPS nếu production
        sameSite: "lax",
        maxAge: 60 * 60 * 1000, // 1h
    });
        res.json({
            message: "Đăng nhập thành công!",
            token,
            user: { TenDN: user.TenDN, QuyenTK: user.QuyenTK }
        });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server!", error });
    }
};

const sendVerificationEmail = async (email, token) => {
    try {
        // Tạo liên kết xác nhận trực tiếp đến API
        const verificationLink = `${process.env.BASE_URL}/api/verify-email/${token}`;
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Xác nhận đăng ký tài khoản",
            html: `<p>Nhấn <a href="${verificationLink}">tại đây</a> để xác nhận tài khoản của bạn.</p>
                   <p>Nếu liên kết không hoạt động, sao chép và dán đường dẫn sau vào trình duyệt:</p>
                   <p>${verificationLink}</p>
                   <p>Link này có hiệu lực trong 1 giờ.</p>`
        };
        const info = await transporter.sendMail(mailOptions);
        console.log("✅ Email gửi thành công:", info.response);
    } catch (error) {
        console.error("❌ Lỗi khi gửi email:", error);
        throw error;
    }
};

const registerController = async (req, res) => {
    try {
        const { TenDN, Sdt, Email, Matkhau, Gioitinh } = req.body;
        const existingUser = await TaiKhoan.findOne({ $or: [{ Email }, { TenDN }] });
        if (existingUser) {
            return res.status(400).json({ message: 'Email hoặc Tên đăng nhập đã tồn tại' });
        }
        const hashedPassword = await bcrypt.hash(Matkhau, 10);
        const newUser = new TaiKhoan({
            TenDN,
            Sdt,
            Email,
            Matkhau: hashedPassword,
            Gioitinh,
            isVerified: false
        });
        await newUser.save();
        const verificationToken = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        await sendVerificationEmail(Email, verificationToken);
        res.status(201).json({ message: 'Vui lòng kiểm tra email để xác nhận tài khoản.' });
    } catch (error) {
        console.error("Lỗi trong quá trình đăng ký:", error);
        res.status(500).json({ message: 'Lỗi server', error: error.message });
    }
};

const verifyEmailController = async (req, res) => {
    try {
        const { token } = req.params;

        // Xác thực token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Tìm user
        const user = await TaiKhoan.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: "Tài khoản không tồn tại!" });
        }

        // Kiểm tra đã xác nhận chưa
        if (user.isVerified) {
            return res.status(400).json({ message: "Tài khoản đã được xác nhận trước đó!" });
        }

        // Kích hoạt tài khoản
        user.isVerified = true;
        await user.save();

        // Trả về phản hồi thành công (hoặc chuyển hướng đến trang thông báo)
        res.status(200).json({ message: "Tài khoản của bạn đã được xác nhận thành công!" });
        // Nếu muốn chuyển hướng:
        // res.redirect(`${process.env.FRONTEND_URL}/login?verified=true&username=${user.TenDN}`);
    } catch (error) {
        console.error('Verification error:', error.message);
        if (error.name === 'TokenExpiredError') {
            return res.status(400).json({ message: "Link xác nhận đã hết hạn!" });
        } else if (error.name === 'JsonWebTokenError') {
            return res.status(400).json({ message: "Link xác nhận không hợp lệ!" });
        }
        res.status(500).json({ message: "Lỗi server!" });
    }
};

const forgotPassword = async (req, res) => {
    try {
        const { Email } = req.body;

        // Kiểm tra email có tồn tại trong hệ thống không
        const user = await TaiKhoan.findOne({ Email });
        if (!user) {
            return res.status(400).json({ message: "Người dùng không tồn tại!" });
        }

        // Tạo mật khẩu ngẫu nhiên 6 ký tự từ tập hợp chữ cái và số
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const tempPassword = Array(6).fill().map(() => characters.charAt(Math.floor(Math.random() * characters.length))).join('');
       
        // Băm mật khẩu ngẫu nhiên
        const hashedPassword = await bcrypt.hash(tempPassword, 10);

        // Cập nhật mật khẩu mới vào database
        user.Matkhau = hashedPassword;
        await user.save();

        // Gửi email chứa mật khẩu mới
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: Email,
            subject: "Mật khẩu mới của bạn",
            html: `
                <p>Mật khẩu mới của bạn là: <strong>${tempPassword}</strong></p>
                <p>Hãy sử dụng mật khẩu này để đăng nhập và đổi mật khẩu ngay sau khi đăng nhập thành công.</p>
            `
        });

        res.json({ message: "Mật khẩu mới đã được gửi đến email của bạn!" });
    } catch (error) {
        console.error("Lỗi trong quá trình gửi mật khẩu mới:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

const resetPassword = async (req, res) => {
    try {
        // Kiểm tra dữ liệu đầu vào
        const { email, currentPassword, newPassword, confirmPassword } = req.body;
        if (!email || !currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ message: "Vui lòng cung cấp đầy đủ email, mật khẩu hiện tại, mật khẩu mới và xác nhận mật khẩu!" });
        }

        // Kiểm tra mật khẩu mới và xác nhận mật khẩu có khớp nhau không
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Mật khẩu mới và xác nhận mật khẩu không khớp, vui lòng kiểm tra lại!" });
        }

        // Tìm người dùng theo email
        const user = await TaiKhoan.findOne({ Email: email });
        if (!user) {
            return res.status(404).json({ message: "Người dùng không tồn tại!" });
        }

        // So sánh mật khẩu hiện tại (mật khẩu tạm thời được cấp qua email) với mật khẩu trong cơ sở dữ liệu
        const isPasswordValid = await bcrypt.compare(currentPassword, user.Matkhau);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Mật khẩu được cấp không tồn tại!" });
        }

        // Mã hóa mật khẩu mới
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Cập nhật mật khẩu
        await TaiKhoan.findByIdAndUpdate(user._id, { Matkhau: hashedPassword });

        // Phản hồi thành công
        res.json({ message: "Mật khẩu mới đã cập nhật thành công!" });
    } catch (error) {
        console.error('Error in resetPassword:', error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};

exports.verifyAndSetNewPassword = async (req, res) => {
    try {
        // Kiểm tra dữ liệu đầu vào
        const { email, currentPassword, newPassword, confirmPassword } = req.body;
        if (!email || !currentPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({ message: "Vui lòng cung cấp đầy đủ email, mật khẩu hiện tại, mật khẩu mới và xác nhận mật khẩu!" });
        }

        // Kiểm tra mật khẩu mới và xác nhận mật khẩu có khớp nhau không
        if (newPassword !== confirmPassword) {
            return res.status(400).json({ message: "Mật khẩu mới và xác nhận mật khẩu không khớp, vui lòng kiểm tra lại!" });
        }

        // Tìm người dùng theo email
        const user = await TaiKhoan.findOne({ Email: email });
        if (!user) {
            return res.status(404).json({ message: "Người dùng không tồn tại!" });
        }

        // So sánh mật khẩu hiện tại (mật khẩu tạm thời được cấp qua email) với mật khẩu trong cơ sở dữ liệu
        const isPasswordValid = await bcrypt.compare(currentPassword, user.Matkhau);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Mật khẩu được cấp không tồn tại!" });
        }

        // Mã hóa mật khẩu mới
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Cập nhật mật khẩu
        user.Matkhau = hashedPassword;
        await user.save();

        // Phản hồi thành công
        res.json({ message: "Mật khẩu mới đã cập nhật thành công!" });
    } catch (error) {
        console.error('Error in verifyAndSetNewPassword:', error);
        res.status(500).json({ message: "Lỗi server", error: error.message });
    }
};
  


module.exports = { login, registerController, verifyEmailController, forgotPassword, resetPassword, sendVerificationEmail };