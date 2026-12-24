import { Link } from 'react-router';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import './SignUpPage.css';
import API_URL from '../config';

export default function SignUpPage({ email, setEmail, password, setPassword, name, setName }) {

  const navigate = useNavigate(null);

  const handleSignUp = async (e) => {

    e.preventDefault();

    const response = await fetch(API_URL+'/signup', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userName: name,
        email,
        password
      })
    });

    const data = await response.json();

    if (response.ok) {
      toast.success(data.message, {
        position: 'top-right',
        autoClose: 2000
      });
    } else {
      toast.error(data.message, {
        position: 'top-right',
        autoClose: 2000
      })
    }

    setEmail('');
    setName('');
    setPassword('');

    if (data.message === 'Student Registered Successfully') {
      navigate('/')
    };
  }

  return (
    <>
      <div className='signup-container'>
        <title>SignUp Page</title>
        <div className="signup-page">
          <h2>Sign Up</h2>
          <form onSubmit={handleSignUp}>
            <input
              placeholder='Enter student name'
              type='text'
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <input
              placeholder="Enter student email"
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
            <div className='sign-cont'>
              <button type='submit' className='signup-btn'>Sign Up</button>
            </div>
          </form>
          <Link to='/'><p>Back</p></Link>
        </div>
      </div>
    </>
  )
}