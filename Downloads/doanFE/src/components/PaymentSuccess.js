import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/PaymentSuccess.css';

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const hasSaved = useRef(false); // Cờ kiểm soát lưu một lần duy nhất

  useEffect(() => {
    const saveAppointment = async () => {
      if (hasSaved.current) return; // Đã lưu thì không lưu nữa
      hasSaved.current = true;

      const alreadySaved = localStorage.getItem('appointmentSaved');
      if (alreadySaved === 'true') return;

      const pendingAppointment = localStorage.getItem('pendingAppointment');
      if (!pendingAppointment) {
        console.error('No pending appointment found in localStorage');
        return;
      }

      try {
        const appointmentData = JSON.parse(pendingAppointment);
        const token = localStorage.getItem('token');

        const response = await fetch('http://127.0.0.1:5000/api/lichhen', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(appointmentData),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || 'Lỗi lưu lịch hẹn');
        }

        const result = await response.json();
        localStorage.setItem('appointmentSaved', 'true');
        console.log('Lịch hẹn đã được lưu:', result);
      } catch (error) {
        console.error('Lỗi lưu lịch hẹn:', error);
      }
    };

    saveAppointment();

    const timeout = setTimeout(() => {
      localStorage.removeItem('appointmentSaved');
      navigate('/', { replace: true });
    }, 3000);

    return () => clearTimeout(timeout);
  }, [navigate]);

  return (
    <div className="payment-success-container">
      <div className="payment-success-box">
        <h1 className="payment-success-title">Thanh toán thành công!</h1>
        <p className="payment-success-message">Lịch hẹn của bạn đã được lưu. Bạn sẽ được chuyển về trang chủ trong giây lát...</p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
