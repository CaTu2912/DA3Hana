import React, { useEffect, useState } from 'react';
import '../assets/css/ProfilePage.css';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    TenDN: '',
    Sdt: '',
    Gioitinh: ''
  });

  const email = localStorage.getItem('email');

  useEffect(() => {
    if (email) {
      fetch(`/api/taikhoan/profile?email=${email}`)
        .then((res) => res.json())
        .then((data) => {
          setUser(data);
          setFormData({
            TenDN: data.TenDN,
            Sdt: data.Sdt,
            Gioitinh: data.Gioitinh
          });
        })
        .catch((err) => console.error('Lỗi tải thông tin hồ sơ:', err));
    }
  }, [email]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    fetch(`/api/taikhoan/update`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, ...formData })
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setEditMode(false);
        alert('✅ Cập nhật hồ sơ thành công');
      })
      .catch((err) => console.error('Lỗi cập nhật hồ sơ:', err));
  };

  const handlePasswordChange = () => {
    const newPassword = prompt('Nhập mật khẩu mới:');
    if (newPassword) {
      fetch('/api/taikhoan/update-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      })
        .then((res) => res.json())
        .then(() => alert('🔐 Đổi mật khẩu thành công'))
        .catch((err) => console.error('Lỗi đổi mật khẩu:', err));
    }
  };

  if (!user) return <div className="profile-container">Đang tải hồ sơ...</div>;

  return (
    <div className="profile-container">
      <h2>👤 Hồ sơ cá nhân</h2>

      {editMode ? (
        <div className="profile-form">
          <label>Tên đăng nhập:
            <input type="text" name="TenDN" value={formData.TenDN} onChange={handleChange} />
          </label>
          <label>Số điện thoại:
            <input type="text" name="Sdt" value={formData.Sdt} onChange={handleChange} />
          </label>
          <label>Giới tính:
            <select name="Gioitinh" value={formData.Gioitinh} onChange={handleChange}>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
          </label>
          <button onClick={handleSave}>💾 Lưu</button>
          <button onClick={() => setEditMode(false)}>❌ Huỷ</button>
        </div>
      ) : (
        <div className="profile-info">
          <p><strong>Tên đăng nhập:</strong> {user.TenDN}</p>
          <p><strong>Email:</strong> {user.Email}</p>
          <p><strong>Số điện thoại:</strong> {user.Sdt}</p>
          <p><strong>Giới tính:</strong> {user.Gioitinh}</p>
          <p><strong>Xác thực email:</strong> {user.isVerified ? '✅ Có' : '❌ Chưa'}</p>
          <button onClick={() => setEditMode(true)}>✏️ Chỉnh sửa</button>
          <button onClick={handlePasswordChange}>🔑 Đổi mật khẩu</button>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
