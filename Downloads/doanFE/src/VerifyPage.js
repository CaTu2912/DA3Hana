import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './assets/css/VerifyPage.css';

const VerifyPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const success = searchParams.get('success');
    const error = searchParams.get('error');
    const username = searchParams.get('username');

    if (success) {
      setIsSuccess(true);
      setMessage(`Chào ${username}, tài khoản của bạn đã được xác nhận thành công!`);
    } else if (error === 'not-found') {
      setMessage('Tài khoản không tồn tại.');
    } else if (error === 'already-verified') {
      setMessage('Tài khoản đã được xác nhận trước đó.');
    } else if (error === 'expired') {
      setMessage('Link xác nhận đã hết hạn.');
    } else if (error === 'invalid') {
      setMessage('Link xác nhận không hợp lệ.');
    } else {
      setMessage('Đã có lỗi xảy ra. Vui lòng thử lại sau.');
    }
  }, [searchParams]);

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="verify-container">
      <div className="verify-box">
        <div className={`checkmark ${isSuccess ? 'success' : 'error'}`}>
          {isSuccess ? '✔' : '✖'}
        </div>
        <h1>{isSuccess ? 'Xác Nhận Thành Công!' : 'Xác Nhận Thất Bại'}</h1>
        <p>{message}</p>
        {isSuccess && (
          <button className="btn" onClick={handleLoginRedirect}>
            Đi đến Đăng Nhập
          </button>
        )}
      </div>
    </div>
  );
};

export default VerifyPage;