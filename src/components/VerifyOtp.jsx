import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { toast } from "react-toastify";
import './VerifyOtp.css';
import API_URL from '../config';

export default function VerifyOtp() {
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [coolDown, setCoolDown] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();


  // Email passed from forget password page
  const email = location.state?.email;

  useEffect(() => {
    if(timeLeft <= 0) return setCoolDown(5);

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Timer Inside Resend Button
  useEffect(() => {
    if(coolDown <= 0) return;

    const timer = setInterval(() => {
      setCoolDown(prev => prev - 1)
    }, 1000);

    return () => clearInterval(timer);
  }, [coolDown]);

  const formatTime = () => {
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;

    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  const handleVerify = async (e) => {
    e.preventDefault();

    if(timeLeft <= 0) {
      toast.error('OTP Expired', {
        position : 'top-right',
        autoClose : 1000
      });
      return;
    };

    const res = await fetch(API_URL+'/verify-otp', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, otp, newPassword })
    });

    const data = await res.json();

    if (res.ok) {
      toast.success(data.message, {
        position: 'top-right',
        autoClose: 1000
      });
      navigate('/');
    } else {
      toast.error(data.message, {
        position: 'top-right',
        autoClose: 1000
      });
      navigate('/forget-password');
    }
  }

  const handleResendOtp = async () => {

    if(coolDown > 0) return;

    const res = await fetch(API_URL+'/send-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if(res.ok){
      toast.success('New OTP sent!', {
        position : 'top-right',
        autoClose : 1000
      });
      setTimeLeft(300);
    }else{
      toast.error(data.message, {
        position : 'top-right',
        autoClose : 1000
      })
    };
  }

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2>Verify OTP</h2>

        <p className="timer">OTP Expires in: <b>{formatTime()}</b></p>

        {timeLeft <= 0 && (
          <p className="expired">OTP Expired</p>
        )}
        
        {(timeLeft <= 0 || coolDown > 0) && (
          <button onClick={handleResendOtp} className="resend-btn" disabled={coolDown > 0}>{coolDown > 0 ? `Resend in (${coolDown}s)` : 'Resend OTP'}</button>
        )}

        <form onSubmit={handleVerify}>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="input"
          />

          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="input"
          />

          <button type="submit" className="reset-btn">Reset Password</button>
        </form>
      </div>
    </div>
  )
}