import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router"
import defaultprofile from "../assets/user.png";
import './StudentProfile.css';
import API_URL from '../config';

export default function StudentProfile({ setEditingStudent, setFormValues }) {

  const { id } = useParams();
  const [student, setStudent] = useState({});
  const navigate = useNavigate(null);

  const fetchstudent = async () => {

    const token = localStorage.getItem('token');

    const response = await fetch(API_URL+`/students/single/${id}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();
    setStudent(data);

  };

  useEffect(() => {
    fetchstudent();
  }, []);

  const startEdit = (student) => {
    setEditingStudent(student);
    setFormValues(student);
    navigate(`/dashboard/editStudent/${student._id}`)
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile">
          <img src={student.profileImage || defaultprofile} alt="profile" className="image"/>
          <h2>{student.studentName}</h2>
          <span className={`status ${student.status}`}>{student.status}</span>
        </div>

        <div className="section-info">
          <div className="section personal-info">
            <div className="info">
              <h3>Personal Info</h3>
              <p><b>Email :</b> {student.email}</p>
              <p><b>Age :</b> {student.age}</p>
              <p><b>Address :</b> {student.address}</p>
              <p><b>Sex :</b> {student.sex}</p>
              <p><b>Contact :</b> {student.contact}</p>
            </div>
          </div>

          <div className="section">
            <div className="info">
              <h3>Academic Info</h3>
              <p><b>Course :</b> {student.course}</p>
              <p><b>Marks :</b> {student.marks}</p>
              <p><b>Attendance(%) :</b> {student.attendance}</p>
            </div>
          </div>

          <div className="section">
            <div className="info">
              <h3>Other Info</h3>
              <p><b>DOB :</b> {student.dateOfBirth}</p>
              <p><b>Joining Date :</b> {student.joiningDate}</p>
            </div>
          </div>
        </div>

        <div className="btn-grp">
          <button className="edit" onClick={() => startEdit(student)}>Edit</button>
          <button className="back" onClick={() => navigate('/dashboard/students')}>Back</button>
        </div>

      </div>
    </div>
  )
}