import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '../assets/css/PaymentPage.css';

const PaymentPage = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const amount = queryParams.get('amount');
  const orderInfo = queryParams.get('orderInfo');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.history.replaceState(null, '', window.location.pathname);
    const createPayment = async () => {
      if (!amount || !orderInfo) {
        setError('Thiếu thông tin thanh toán. Vui lòng quay lại và thử lại.');
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/payment/create_payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount, orderInfo }),
        });

        const result = await response.json();
        if (response.ok && result.payUrl) {
          setIsRedirecting(true);
          window.location.href = result.payUrl;
        } else {
          setError(result.message || 'Không lấy được đường dẫn thanh toán. Vui lòng thử lại.');
        }
      } catch (error) {
        console.error('Lỗi tạo thanh toán:', error);
        setError('Đã xảy ra lỗi khi kết nối đến cổng thanh toán. Vui lòng thử lại sau.');
      }
    };

    createPayment();
  }, [amount, orderInfo]);

  return (
    <div className="payment-page">
      <div className="payment-card">
        {isRedirecting ? (
          <>
            <h2 className="payment-heading">Đang chuyển đến trang thanh toán...</h2>
            <p className="payment-text">Vui lòng chờ trong giây lát.</p>
            <div className="spinner">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          </>
        ) : error ? (
          <>
            <h2 className="payment-heading payment-error-heading">Lỗi thanh toán</h2>
            <p className="payment-text">{error}</p>
            <a href="/maulichhen" className="payment-button">Quay lại đặt lịch</a>
          </>
        ) : (
          <>
            <h2 className="payment-heading">Đang xử lý thanh toán...</h2>
            <p className="payment-text">Vui lòng chờ trong khi chúng tôi thiết lập thanh toán.</p>
            <div className="spinner">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
