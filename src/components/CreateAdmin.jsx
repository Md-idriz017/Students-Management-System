import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import API_URL from '../config';
import './CreateAdmin.css';

export default function CreateAdmin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();

  const handleCreateAdmin = async (e) => {

    setloading(true);
    e.preventDefault();

    setTimeout(async () => {

      const token = localStorage.getItem('token');

      const response = await fetch(API_URL+'/create-admin', {
        method: 'POST',
        headers: {
          Authorization: ` Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message, {
          position: 'top-right',
          autoClose: 1000
        });
      } else {
        toast.error(data.message, {
          position: 'top-right',
          autoClose: 1000
        });
      }
      setloading(false);
    }, 1000)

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
      <div className="create-admin-container">
        <title>Create Admin</title>
        <p className="back" onClick={()=> navigate('/dashboard')}>&lt;Back</p>
        <div className="admin-page">
          <form onSubmit={handleCreateAdmin}>
            <h2>Create Admin</h2>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Create Admin</button>
          </form>
        </div>
      </div>
    </>
  )
}