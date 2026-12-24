import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router"
import defaultprofile from "../assets/user.png";
import './StudentProfile.css';
import API_URL from '../config';

export default function MyProfile() {

  const [user, setUser] = useState({});
  const navigate = useNavigate(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');
  const modelRef = useRef();

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode]);

  useEffect(() => {
    if(darkMode){
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [darkMode]);

  const fetchstudent = async () => {

    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/')
    }

    const response = await fetch(API_URL+`/my-student-profile`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    
    setUser(data);
  };

  useEffect(() => {
    fetchstudent();
  }, []);

  useEffect(() => {
    if(showConfirm){
      modelRef.current.focus();
    }
  }, [showConfirm])


  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('adminId');
    localStorage.removeItem('userName');
    localStorage.removeItem('theme');
    navigate('/');
  }

  function handleCancelLogout(){
    setShowConfirm(false);
  }

  function handleKeyDown(e){
    if(e.key === 'Enter'){
      handleLogout();
    };

    if(e.key === 'Escape'){
      handleCancelLogout()
    }
  }
  
  return (
    <>
    {showConfirm && (
        <div className='style-overlay' ref={modelRef} tabIndex='0' onKeyDown={handleKeyDown}>
          <div className='style-model'>
            <h3>Are you sure?</h3>
            <p>This action cannot be undone</p>
            <button onClick={handleLogout} className='yes-btn'>Yes</button>
            <button onClick={handleCancelLogout} className='cancel-btn'>Cancel</button>
          </div>
        </div>
      )}
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile">
            <button onClick={() => setDarkMode(!darkMode)} className={darkMode ? 'theme-dark' : 'theme-light'} >{darkMode ? '🔆' : '🌙'}</button>
            <img src={user.profileImage || defaultprofile} alt="profile" />
            <h2>{user.studentName}</h2>
            <span className={`status ${user.status}`}>{user.status}</span>
          </div>

          <div className="section-info">
            <div className="section personal-info">
              <div className="info">
                <h3>Personal Info</h3>
                <p><b>Email :</b> {user.email}</p>
                <p><b>Age :</b> {user.age}</p>
                <p><b>Address :</b> {user.address}</p>
                <p><b>Sex :</b> {user.sex}</p>
                <p><b>Contact :</b> {user.contact}</p>
              </div>
            </div>

            <div className="section">
              <div className="info">
                <h3>Academic Info</h3>
                <p><b>Course :</b> {user.course}</p>
                <p><b>Marks :</b> {user.marks}</p>
                <p><b>Attendance(%) :</b> {user.attendance}</p>
              </div>
            </div>

            <div className="section">
              <div className="info stretch">
                <h3>Other Info</h3>
                <p><b>DOB :</b> {user.dateOfBirth}</p>
                <p><b>Joining Date :</b> {user.joiningDate}</p>
              </div>
            </div>
          </div>

          <div className="btn-grp">
            <button onClick={() => navigate('/edit-profile')} className="edit-profile">Edit Profile</button>
            <button onClick={() => setShowConfirm(true)} className="log-out">logout</button>
          </div>
        </div>
      </div>
    </>
  )
}