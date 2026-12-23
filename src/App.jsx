import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import SignUpPage from './components/SignUpPage';
import StudentsDetails from './components/StudentsDetails';
import Home from './components/Home';
import AddStudent from './components/AddStudent';
import StudentProfile from './components/StudentProfile';
import EditStudent from './components/EditStudent';
import CreateAdmin from './components/CreateAdmin';
import MyProfile from './components/MyProfile';
import EditProfile from './components/EditProfile';
import ForgetPassword from './components/ForgetPassword';
import VerifyOtp from './components/VerifyOtp';
import ProtectedRoute from './components/ProtectedRoute';
import { Routes, Route } from 'react-router';
import { useState } from 'react';
import './data/chartSetup';
import './App.css';

function App() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formValues, setFormValues] = useState({
    studentName: '',
    profileImage: '',
    email: '',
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

  return (
    <Routes>
      <Route path='/' element={<LoginPage email={email} setEmail={setEmail} password={password} setPassword={setPassword} />} />

      <Route path='/signup' element={<SignUpPage email={email} setEmail={setEmail} password={password} setPassword={setPassword} name={name} setName={setName} />} />

      <Route path='/dashboard' element={
        <ProtectedRoute role='admin'>
          <Dashboard name={name} />
        </ProtectedRoute>
      }>
        <Route index element={<Home students={students} setStudents={setStudents} />} />

        <Route path='students' element={<StudentsDetails students={students} setStudents={setStudents} editingStudent={editingStudent} setEditingStudent={setEditingStudent} formValues={formValues} setFormValues={setFormValues} />} />

        <Route path='addStudent' element={<AddStudent />} />

        <Route path='student/:id' element={<StudentProfile setEditingStudent={setEditingStudent} setFormValues={setFormValues} />} />

        <Route path='editStudent/:id' element={<EditStudent students={students} setStudents={setStudents} editingStudent={editingStudent} setEditingStudent={setEditingStudent} formValues={formValues} setFormValues={setFormValues} />} />

        <Route path='create-admin' element={<CreateAdmin />} />
      </Route>

      <Route path='/my-profile' element={
        <ProtectedRoute role='student'>
          <MyProfile setEditingStudent={setEditingStudent} setFormValues={setFormValues} />
        </ProtectedRoute>
      } />

      <Route path='/edit-profile' element={
        <ProtectedRoute role='student'>
          <EditProfile />
        </ProtectedRoute>
      } />

      <Route path='/forget-password' element={<ForgetPassword />} />

      <Route path='/verify-otp' element={<VerifyOtp />} />

    </Routes>
  )
}

export default App;
