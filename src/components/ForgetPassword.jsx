import { useState } from "react"
import { useNavigate } from "react-router"
import { toast } from "react-toastify";
import './ForgetPassword.css';
import API_URL from '../config';

export default function ForgetPassword() {

  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();

    const res = await fetch(API_URL+'/send-otp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (res.ok) {
      toast.success(data.message, {
        position: 'top-right',
        autoClose: 2000
      });
      // GO TO OTP PAGE
      navigate('/verify-otp', { state: { email } })
    } else {
      toast.error(data.message, {
        position: 'top-right',
        autoClose: 1000
      })
    }
  }

  return (
    <div className="forget-password-container">
      <div className="forget-password-card">
        <h2>Forget Password</h2>
        <p className="back" onClick={() => navigate('/')}>&lt; Back</p>

        <form onSubmit={handleSendOtp}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit" className="send-otp">Send OTP</button>
        </form>
      </div>
    </div>
  )
}