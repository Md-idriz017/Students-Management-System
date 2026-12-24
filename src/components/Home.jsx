import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import BarChart from './charts/BarChart';
import CoursePieChart from './charts/CoursePieChart';
import LineChart from './charts/LineChart';
import GenderPieChart from './charts/GenderPieChart';
import AttendancePieChart from './charts/AttendancePieChart';
import ResultPieChart from './charts/ResultPieChart';
import './Home.css';
import API_URL from '../config';

export default function Home({ students, setStudents }) {
  
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  const course = new Set(students.map((stu) => stu.course.toUpperCase()));
  
  const totalCourse = course.size;

  const navigate = useNavigate(null);

  useEffect(() => {
    if(darkMode){
      document.body.classList.add('dark');
    }else{
      document.body.classList.remove('dark')
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode]);

  useEffect(() => {
    const fetchStudent = async () => {

      const adminId = JSON.parse(localStorage.getItem('adminId'));
      const token = localStorage.getItem('token');

      const response = await fetch(API_URL+`/students/${adminId}`, {
        method : 'GET',
        headers : {
          Authorization : `Bearer ${token}`,
          'Content-Type' : 'application/json'
        }
      });

      const data = await response.json();

      setStudents(data);
    };

    fetchStudent();
  }, []);

  return (
    <>
      <div style={{ padding: '10px'}}>
        <div className='header'>
          <div>
            <h2>HOME</h2>
          </div>
          <div className='theme'>
            <button className={ darkMode ? 'theme-dark' : 'theme-light'} onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? '🔆' : '🌙'}
            </button>
          </div>
        </div>
        <p className='greeting'>Welcome Back</p>

        <div className='card-container'>
          
          <div className='card1 card'>
            <h3>{students.length}</h3>
            <p>Total Students</p>
          </div>

          <div className='card2 card'>
            <h3>{totalCourse}</h3>
            <p>Courses</p>
          </div>

          <div className='card3 card'>
            <h3>{students.length>0 ? 'Active' : 'No Data'}</h3>
            <p>Status</p>
          </div>
        </div>

        <div className='btn-container'>
          <button className='btn-primary btn' onClick={() => navigate('/dashboard/students')}>View Students</button>
          <button className='btn-secondary btn' onClick={() => navigate('/dashboard/students')}>+ Add Student</button>
        </div>

        <div className='chart-box'>
          <div className='box pie'>
            <CoursePieChart students={students} darkMode={darkMode} />
          </div>

          <div className='box'>
            <BarChart students={students} darkMode={darkMode} />
          </div>     

          <div className='box pie'>
            <GenderPieChart students={students} darkMode={darkMode} />
          </div>  
          
          <div className='box pie'>
            <AttendancePieChart students={students} darkMode={darkMode} />
          </div>

          <div className='box line'>
            <LineChart students={students} darkMode={darkMode} />
          </div> 

          <div className='box pie'>
            <ResultPieChart students={students} darkMode={darkMode} />
          </div>  
        </div>

        <div className='recent-box'>
          <h3>Recent Students</h3>
          {students.length === 0 ? (
            <p>No Students Info Added yet</p>
          ) : (
            students.slice(-5).map((stu) => (
              <div key={stu._id} className='student-item'>
                <span>{stu.studentName}</span>
                <span className='course'>{stu.course}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}