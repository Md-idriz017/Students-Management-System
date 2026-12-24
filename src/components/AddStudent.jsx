import { useState } from 'react';
import { toast } from 'react-toastify';
import './AddStudent.css';
import { Navigate, useNavigate } from 'react-router';
import API_URL from '../config';

export default function AddStudent() {

  const [loading, setLoading] = useState(false);
  const adminId = JSON.parse(localStorage.getItem('adminId'));
  const token = localStorage.getItem('token');
  const navigate = useNavigate(null);

  const [formData, setFormData] = useState({
    studentName: '',
    profileImage: '',
    email: '',
    password : '',
    age: '',
    sex: '',
    course: '',
    contact: '',
    address: '',
    dateOfBirth: '',
    joiningDate: '',
    status: '',
    marks: '',
    attendance: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    setLoading(true);

    setTimeout(async () => {
      e.preventDefault();

      const response = await fetch(API_URL+'/students', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ adminId, ...formData })
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message, {
          position: 'top-right',
          autoClose: 2000
        });
        setLoading(false);
        if(data.message === 'Added Successfully') navigate(`/dashboard/student/${data.student._id}`);
        
      } else {
        toast.error(data.message, {
          position: 'top-right',
          autoClose: 2000
        });
        setLoading(false);
      }
    }, 500);

    setFormData({
      studentName: '',
      profileImage: '',
      email: '',
      password : '',
      age: '',
      sex: '',
      course: '',
      contact: '',
      address: '',
      dateOfBirth: '',
      joiningDate: '',
      status: '',
      marks: '',
      attendance: ''
    });

  };

  return (
    <>
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
      <div className='add-container'>
        <div className='form-container'>
          <div className='add-card'>
            <h2>Add Student</h2>
            <p className='back' onClick={()=> navigate('/dashboard/students')}>&lt;Back</p>

            <form className='student-form'>
              <div className='input-group'>
                <label>Name <span className='must'>*</span></label>
                <input
                  type='text'
                  name='studentName'
                  onChange={handleChange}
                  value={formData.studentName}
                  placeholder='Enter student name'
                />
              </div>
              <div className='input-group'>
                <label>Email <span className='must'>*</span></label>
                <input
                  type='email'
                  name='email'
                  onChange={handleChange}
                  value={formData.email}
                  placeholder='Enter student email'
                />
              </div>
              <div className='input-group'>
                <label>Password <span className='must'>*</span></label>
                <input
                  type='password'
                  name='password'
                  onChange={handleChange}
                  value={formData.password}
                  placeholder='Enter password'
                />
              </div>
              <div className='input-group'>
                <label>Profile Image  (Optional)</label>
                <input
                  type='text'
                  name='profileImage'
                  onChange={handleChange}
                  value={formData.profileImage || ''}
                  placeholder='Paste Image Url'
                />
              </div>
              <div className='input-group'>
                <label>Age <span className='must'>*</span></label>
                <input
                  type='number'
                  name='age'
                  onChange={handleChange}
                  value={formData.age}
                  placeholder='Enter age'
                />
              </div>
              <div className='input-group'>
                <label>Sex <span className='must'>*</span></label>
                <select name='sex' onChange={handleChange} value={formData.sex}>
                  <option value=''>Select</option>
                  <option value='male'>Male</option>
                  <option value='female'>Female</option>
                  <option value='others'>Others</option>
                </select>
              </div>
              <div className='input-group'>
                <label>Course <span className='must'>*</span></label>
                <input
                  type='text'
                  name='course'
                  onChange={handleChange}
                  value={formData.course}
                  placeholder='Enter course'
                />
              </div>
              <div className='input-group'>
                <label>Contact <span className='must'>*</span></label>
                <input
                  type='number'
                  name='contact'
                  onChange={handleChange}
                  value={formData.contact}
                  placeholder='Enter contact number'
                />
              </div>
              <div className='input-group'>
                <label>Address <span className='must'>*</span></label>
                <textarea
                  name='address'
                  placeholder='Enter Student Address'
                  onChange={handleChange}
                  value={formData.address}
                />
              </div>
              <div className='input-group'>
                <label>DOB <span className='must'>*</span></label>
                <input
                  name='dateOfBirth'
                  type='date'
                  onChange={handleChange}
                  value={formData.dateOfBirth}
                />
              </div>
              <div className='input-group'>
                <label>Joining Date <span className='must'>*</span></label>
                <input
                  name='joiningDate'
                  type='date'
                  onChange={handleChange}
                  value={formData.joiningDate}
                />
              </div>
              <div className='input-group'>
                <label>Status <span className='must'>*</span></label>
                <select name='status' onChange={handleChange} value={formData.status}>
                  <option value=''>Select</option>
                  <option value='active'>Active</option>
                  <option value='Inactive'>Inactive</option>
                </select>
              </div>
              <div className='input-group'>
                <label>Marks <span className='must'>*</span></label>
                <input
                  name='marks'
                  type='Number'
                  placeholder='Enter Marks'
                  onChange={handleChange}
                  value={formData.marks}
                />
              </div>
              <div className='input-group'>
                <label>Attendance (%)<span className='must'>*</span></label>
                <input
                  name='attendance'
                  type='Number'
                  placeholder='Enter Attendance'
                  onChange={handleChange}
                  value={formData.attendance}
                />
              </div>
            </form>
            <div className='btn-container'>
              <button className='add-student-btn' onClick={handleSubmit}>Add Student</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}