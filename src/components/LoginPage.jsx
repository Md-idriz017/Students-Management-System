import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useState } from "react";
import { toast } from "react-toastify";
import './LoginPage.css';
import API_URL from '../config';

export function LoginPage({ email, setEmail, password, setPassword }) {

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(null);

  const handleLogin = async (e) => {

    setLoading(true);

    e.preventDefault();

    setTimeout(async () => {

      const response = await fetch(API_URL+"/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });


      const data = await response.json();
  
      if (response.ok) {
        localStorage.setItem('userName', JSON.stringify(data.user.userName));
        localStorage.setItem('adminId', JSON.stringify(data.adminId));
        localStorage.setItem('role',data.user.role);
        toast.success(data.message, {
          position: 'top-right',
          autoClose: 2000
        });
      } else {
        toast.error(data.message, {
          position: 'top-right',
          autoClose: 2000
        });
      }

      if(data.token && data.user.role === 'admin'){
        localStorage.setItem('token', data.token);
        navigate('/dashboard');
      }else if (data.token && data.user.role === 'student'){
        localStorage.setItem('token', data.token);
        navigate('/my-profile');
      }

      setLoading(false);
    }, 2000);

    setEmail('');
    setPassword('');
  }

  return (
    <>
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
      <div className="login-container">
        <title>Login Page</title>
        <div className="login-page">
          <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              placeholder="Enter your email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <input
              placeholder="Enter password"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            
            <div className="btn-cont">
              <button type="submit" className="login-btn" >Login</button>
            </div>
          </form>
          <p>Want to register student ? 👉 <Link to='/signup'><span className="signup-text">SignUp</span></Link></p>

          <Link to='/forget-password'><p style={{fontSize:'14px', textAlign:'center', cursor:'pointer', marginBottom: '0px', textDecoration:'underline'}}>Forget Password ?</p></Link>
        </div>
      </div>
    </>
  )
}

export default LoginPage;