import './Dashboard.css';
import { Link, Outlet } from 'react-router';
import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router';

//Outlet --> this shows right side data without changing sidebar

export default function Dashboard() {

  const navigate = useNavigate(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const modelRef = useRef();

  const role = localStorage.getItem('role');
  const userName = JSON.parse(localStorage.getItem('userName'));

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/');
    }
  }, []);

  useEffect(() => {
    if(showConfirm){
      modelRef.current.focus();
    }
  }, [showConfirm]);

  if(role !== 'admin'){
    return(
      <div>
        <h2>Access Denied</h2>
      </div>
    )
  }


  function confirmLogout() {
    setShowConfirm(true);
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userName');
    localStorage.removeItem('adminId');
    localStorage.removeItem('theme');

    navigate('/');
    setShowConfirm(false);
  }

  function handleCancelLogout() {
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
      <div className='container'>
        <div className='top-section'>
          <div className='profile'>
            <p>Hi👋 {userName}</p>
          </div>

          <div className='details'>
            <Link to='/dashboard/'><p>Home</p></Link>
            <Link to='/dashboard/students'><p>Students</p></Link>
            <Link to='/dashboard/create-admin'><p>Create Admin</p></Link>
            <p className='logout' onClick={confirmLogout}>Logout</p>
          </div>
        </div>

        <div style={{ width: '100%' }} className='content'>
          <Outlet />
        </div>

      </div>
    </>
  )
}