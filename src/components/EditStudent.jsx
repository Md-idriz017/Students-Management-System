import { useNavigate, useParams } from "react-router";
import { useState } from "react";
import { toast } from "react-toastify";
import './EditStudent.css';
import { useEffect } from "react";
import API_URL from '../config';

export default function EditStudent({ setStudents, setEditingStudent, setFormValues, formValues, editingStudent }) {

  const token = localStorage.getItem('token');
  const navigate = useNavigate(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    const fetchStudent = async () => {
      const res = await fetch(API_URL+`/students/single/${id}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await res.json();
      setFormValues(data);
    };

    fetchStudent();
  }, [id])

  //handle form input
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }))
  };

  //handle edit
  const handleEdit = async (e) => {

    setLoading(true);

    setTimeout(async () => {
      e.preventDefault();

      const response = await fetch(API_URL+`/students/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formValues)
      });

      const data = await response.json();

      if (response.ok) {
        setStudents(prev => prev.map(s => s._id === editingStudent._id ? data.updatedStudent : s));

        toast.success(data.message, {
          position: 'top-right',
          autoClose: 2000
        });

        if (data.message === 'Updated Successfully') {
          navigate(`/dashboard/student/${id}`);
        }

        setEditingStudent(null);
        setLoading(false);
      } else {
        toast.error(data.message, {
          position: 'top-right',
          autoClose: 2000
        });
        setLoading(false);
      }
    }, 500);
  }

  function cancelEdit() {
    setEditingStudent(null);
    navigate(`/dashboard/student/${id}`);
  }

  return (
    <>
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
      <div className="edit-container">
        <h3>Edit Student</h3>
        <form className="edit-form">
          <div className="edit-input-group1">
            <label>Name</label>
            <input
              name="studentName"
              value={formValues.studentName}
              onChange={handleInput}
            />
          </div>
          <div className="edit-input-group2">
            <label>Email</label>
            <input
              name="email"
              value={formValues.email}
              onChange={handleInput}
            />
          </div>
          <div className='edit-input-group'>
            <label>Profile Image (Optional)</label>
            <input
              type='text'
              name='profileImage'
              onChange={handleInput}
              value={formValues.profileImage || ''}
              placeholder='Paste Image Url'
            />
          </div>
          <div className="edit-input-group3">
            <label>Age</label>
            <input
              name="age"
              value={formValues.age}
              onChange={handleInput}
            />
          </div>
          <div className="edit-input-group4">
            <label>Sex</label>
            <select
              name="sex"
              value={formValues.sex}
              onChange={handleInput}
            >
              <option value=''>Select</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
              <option value='others'>Others</option>
            </select>
          </div>
          <div className="edit-input-group5">
            <label>Course</label>
            <input
              name="course"
              value={formValues.course}
              onChange={handleInput}
            />
          </div>
          <div className="edit-input-group6">
            <label>Contact</label>
            <input
              name="contact"
              value={formValues.contact}
              onChange={handleInput}
            />
          </div>
          <div className='edit-input-group'>
            <label>Address</label>
            <textarea
              className="full-width"
              name='address'
              placeholder='Address'
              onChange={handleInput}
              value={formValues.address}
            />
          </div>
          <div className='edit-input-group'>
            <label>DOB</label>
            <input
              name='dateOfBirth'
              type='date'
              onChange={handleInput}
              value={formValues.dateOfBirth}
            />
          </div>
          <div className='edit-input-group'>
            <label>Joining Date</label>
            <input
              name='joiningDate'
              type='date'
              onChange={handleInput}
              value={formValues.joiningDate}
            />
          </div>
          <div className='edit-input-group'>
            <label>Status</label>
            <select name='status' onChange={handleInput} value={formValues.status}>
              <option value=''>Select</option>
              <option value='active'>Active</option>
              <option value='Inactive'>Inactive</option>
            </select>
          </div>
          <div className='edit-input-group'>
            <label>Marks</label>
            <input
              name='marks'
              type='Number'
              placeholder='Enter Marks'
              onChange={handleInput}
              value={formValues.marks}
            />
          </div>
          <div className='edit-input-group'>
            <label>Attendance (%)</label>
            <input
              name='attendance'
              type='Number'
              placeholder='Enter Attendance'
              onChange={handleInput}
              value={formValues.attendance}
            />
          </div>
        </form>
        <div className="button-container">
          <button className="update-btn" onClick={handleEdit}>Update</button>
          <button onClick={cancelEdit} className="cancel-btn">Cancel</button>
        </div>
      </div>
    </>
  )
}