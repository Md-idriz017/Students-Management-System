import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import API_URL from '../config';
import './EditProfile.css';

export default function EditProfile() {

  const [form, setForm] = useState({
    studentName: '',
    email: '',
    age: '',
    course: '',
    sex: '',
    contact: '',
    address: '',
    dateOfBirth: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');

      const response = await fetch(API_URL+'/my-student-profile', {
        headers: {
          Authorization: ` Bearer ${token}`
        }
      });

      const data = await response.json();
      setForm(data);
    };

    fetchData();
  }, []);

  const handleInput = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');

    const res = await fetch(API_URL+'/complete-profile', {
      method: 'PUT',
      headers: {
        Authorization: ` Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      toast.success(data.message, {
        autoClose: 1000,
        position: 'top-right'
      });
      navigate('/my-profile');
    } else {
      toast.error(data.message, {
        position: 'top-right',
        autoClose: 1000
      })
    }
  };

  return (
    <div className="edit-login-prof">
      <div className="edit-prof">
        <h2>Edit Profile</h2>
        <p className="back-edit" onClick={() => navigate('/my-profile')}>&lt;Back</p>

        <form onSubmit={handleSubmit} className="form-input">
          <div className="input-cont">

            <div>
              <label>Name</label>
              <input
                name='studentName'
                placeholder="Enter name"
                value={form.studentName}
                onChange={handleInput}
              />
            </div>
            <div>
              <label>Email</label>
              <input
                name='email'
                placeholder="Enter email"
                value={form.email}
                onChange={handleInput}
              />
            </div>

            <div>
              <label>Course</label>
              <input
                name='course'
                placeholder="Enter course"
                value={form.course}
                onChange={handleInput}
              />
            </div>

            <div>
              <label>Age</label>
              <input
                name="age"
                placeholder="Enter age"
                value={form.age}
                onChange={handleInput}
              />
            </div>

            <div>
              <label>Address</label>
              <input
                name="address"
                placeholder="Enter address"
                value={form.address}
                onChange={handleInput}
              />
            </div>

            <div>
              <label>DOB</label>
              <input
                type="date"
                name="dateOfBirth"
                value={form.dateOfBirth}
                onChange={handleInput}
              />
            </div>

            <div>
              <label>Sex</label>
              <select name="sex" onChange={handleInput} value={form.sex}>
                <option value=''>Select</option>
                <option value='male'>Male</option>
                <option value='female'>Female</option>
                <option value='others'>Others</option>
              </select>
            </div>
            
            <div>
              <label>Contact</label>
              <input
                name="contact"
                placeholder="Enter contact"
                value={form.contact}
                onChange={handleInput}
              />
            </div>
          </div>

          <div className="save-cont">
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  )

}