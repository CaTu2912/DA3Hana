const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser'); // Thêm import này
const connectDB = require('./db/connect');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const lichsuhenRoutes = require('./routes/lichsuhen');
const CollectionLink = require('./routes/CollectionLink');
const lichHenRoutes = require('./routes/lichHenRoutes');
const doctorLogin = require('./routes/doctorLogin');
const { verifyEmailController } = require('./controllers/authController');
const hosocanhanRoutes = require('./routes/hosocanhan');
const chuyenkhoaRoutes = require('./routes/Chuyenkhoa');
const changePasswordRoute = require('./routes/changePassword');


const app = express();

// Load biến môi trường
dotenv.config();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Địa chỉ frontend
  credentials: true // Cho phép gửi cookie
}));
app.use(cookieParser()); // Đọc cookie
app.use(express.json()); // Parse JSON body
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/Chuyenkhoa', chuyenkhoaRoutes);

// Kết nối MongoDB
connectDB();

// Gắn các router
app.use('/api/auth', authRoutes);
app.use('/api/hosocanhan', hosocanhanRoutes);
app.use('/api/payment', CollectionLink);
app.use('/api/lichhen', lichHenRoutes);
app.use('/api/lichsuhen', lichsuhenRoutes);
app.use('/api/login-doctor', doctorLogin);
app.use('/api/doctor/change-password', changePasswordRoute);
app.get('/api/verify-email/:token', verifyEmailController);

// Khởi động server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));