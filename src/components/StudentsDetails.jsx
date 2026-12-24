import { useState, useEffect } from "react"
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import './StudentsDetails.css';
import API_URL from '../config';

export default function StudentsDetails({ students, setStudents, setEditingStudent, setFormValues }) {

  const token = localStorage.getItem('token');
  const navigate = useNavigate(null);

  const [searchText, setSearchText] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const studentPerPage = 6;
  const indexOfLastStudent = currentPage * studentPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentPerPage;

  const fetchStudents = async () => {
    const adminId = JSON.parse(localStorage.getItem('adminId'));
    const response = await fetch(API_URL+`/students/${adminId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    const data = await response.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchText]);

  useEffect(() => {
    if(showConfirm){
      document.getElementById('model').focus();
    }
  }, [showConfirm])


  const filteredStudents = students.filter((student) =>
    student.studentName.toLowerCase().includes(searchText.toLowerCase())
  );

  const currentstudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);

  const totalPages = Math.ceil(filteredStudents.length / studentPerPage);

  //Edit Button
  const startEdit = (student) => {
    setEditingStudent(student);
    setFormValues(student);
    navigate(`/dashboard/editStudent/${student._id}`); // navigate to editStudent file
  }

  //Delete student

  const handleDelete = async (id) => {

    const res = await fetch(API_URL+`/students/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = await res.json();

    if (res.ok) {
      fetchStudents();
      toast.success(data.message, {
        position: 'top-right',
        autoClose: 2000
      });
    }

    setShowConfirm(false);
    // setStudents(prev => prev.filter(s => String(s._id) !== String(id)));
  };

  function deleteInfo(id) {
    setSelectedStudentId(id);
    setShowConfirm(true);
  }

  function handleCancelDelete() {
    setShowConfirm(false)
    setSelectedStudentId(null)
  }

  function handleKeyDown(e){
    if(e.key === 'Enter'){
      handleDelete(selectedStudentId)
    };

    if(e.key === 'Escape'){
      handleCancelDelete()
    };
  }

  return (
    <>
      {showConfirm && (
        <div className='style-overlay' id="model" tabIndex='0' onKeyDown={handleKeyDown} >
          <div className='style-model'>
            <h3>Are you sure?</h3>
            <p>This action cannot be undone</p>
            <button onClick={() => handleDelete(selectedStudentId)} className='yes-btn'>Yes</button>
            <button onClick={
              handleCancelDelete
            } className='cancel-btn'>Cancel</button>
          </div>
        </div >
      )
      }
      <div className="students-container">
        <div className="students-header">
          <h2>Students Dashboard</h2>
          <Link to='/dashboard/addStudent'><button className="add-btn">+ Add Student</button></Link>
        </div>

        <input
          type="text"
          placeholder="Search students..."
          className="search-bar"
          onChange={(e) => setSearchText(e.target.value)}
          value={searchText}
        />

        {currentstudents.length !== 0 ?
          <div className="table-card">
            <table border='1' cellPadding='10' cellSpacing='0'>
              <thead>
                <tr>
                  <th className="serial-no">S.No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Sex</th>
                  <th>Course</th>
                  <th>Contact</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentstudents.map((student, index) => (

                  <tr className='complete-details' key={student._id} onClick={() => navigate(`/dashboard/student/${student._id}`)}>
                    <td>{index + 1}</td>
                    <td className="student-name">{student.studentName || 'No data'}</td>
                    <td>{student.email || 'No data'}</td>
                    <td>{student.age || 'No data'}</td>
                    <td>{student.sex || 'No data'}</td>
                    <td>{student.course || 'No data'}</td>
                    <td>{student.contact || 'No data'}</td>

                    <td>
                      <button className="edit-btn" onClick={() => startEdit(student)}>Edit</button>
                      <button className="delete-btn" onClick={() => deleteInfo(student._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}>
                &lt; Prev
              </button>
              <p>Page {currentPage} of {totalPages}</p>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next &gt;
              </button>
            </div>
          </div> : <p>------ No student records added ------</p>}

        <div className="mobile-view">
          {filteredStudents.map((stu) => (
            <div key={stu._id} className="mobile-card">
              <div className="card-details">
                <p><strong>Name :</strong> {stu.studentName}</p>
                <p><strong>Email :</strong> {stu.email}</p>
                <p><strong>Age :</strong> {stu.age}</p>
                <p><strong>Sex :</strong> {stu.sex}</p>
                <p><strong>Course :</strong> {stu.course}</p>
                <p><strong>Contact :</strong> {stu.contact}</p>
                <p><strong>Address :</strong> {stu.address}</p>
                <p><strong>DOB :</strong> {stu.dateOfBirth}</p>
                <p><strong>Joining Date :</strong> {stu.joiningDate}</p>
                <p><strong>Status :</strong> {stu.status}</p>
                <p><strong>Marks :</strong> {stu.marks}</p>
                <p><strong>Attendance(%) :</strong> {stu.attendance}</p>
              </div>
              <div className="card-actions">
                <button className="edit-btn" onClick={() => startEdit(stu)}>Edit</button>
                <button className="delete-btn" onClick={() => deleteInfo(stu._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
} 