require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}));
app.use(express.json());

const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

app.get("/", (req, res) => res.send("backend is working"));

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const DEFAULT_ADMIN_ID = process.env.DEFAULT_ADMIN_ID;
const User = require("./models/user");
const sendEmail = require("./uitls/sendEmails");

const verifyToken = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header) return res.send("No token");

    const token = header.split(" ")[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.send("Invalid Token");
      req.user = decoded;
      next();
    });
  } catch (err) {
    res.json({ message: "server error" });
  }
};

app.use("/students", verifyToken);

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "email or password required" });

  const user = await User.findOne({ email });

  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.status(400).json({ message: "Invalid Password" });

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

  res.json({
    message: "Login Successful",
    adminId: user._id,
    user: user,
    role: user.role,
    token,
  });
});

app.post("/signup", async (req, res) => {
  const { userName, email, password } = req.body;

  if (!userName || !email || !password)
    return res
      .status(400)
      .json({ message: "userName or email or password required" });

  const existingUser = await User.findOne({ email });

  if (existingUser)
    return res.status(400).json({ message: "User already exist" });

  const hashedPassword = await bcrypt.hash(password, 10);

  //create user
  const user = new User({
    userName,
    email,
    password: hashedPassword,
    role: "student",
  });

  await user.save();

  // Auto-create student while sign-up
  const student = await new Student({
    studentId: "STU-" + Date.now(),
    adminId: DEFAULT_ADMIN_ID,
    studentName: userName,
    email,
    userId: user._id,
    createAt: new Date(),
    profileImage: "",
    age: "",
    course: "",
    contact: "",
    address: "",
    sex: "",
    marks: 0,
    attendance: 0,
  });

  await student.save();

  res.json({
    message: "Student Registered Successfully",
    userName,
    user: user,
  });
});

app.post("/create-admin", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).send("Access denied");

  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newAdmin = new User({
    email,
    password: hashedPassword,
    role: "admin",
  });

  await newAdmin.save();

  res.json({ message: "New Admin Created", newAdmin });
});

const Student = require("./models/students");
const user = require("./models/user");

app.get("/students", async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).send("Access denied");

  const students = await Student.find();
  res.json(students);
});

app.delete("/students/:id", async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).send("Access denied");

  const student = await Student.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted successfully", student });
});

app.post("/students", async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(404).json({ message: "Access Denied" });

  const {
    studentName,
    email,
    password,
    age,
    course,
    sex,
    contact,
    profileImage,
  } = req.body;

  if (
    !studentName ||
    !email ||
    !password ||
    !age ||
    !course ||
    !sex ||
    !contact
  )
    return res.status(404).json({ message: "Fill the required field" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const studentId = "STU-" + Date.now();

  const user = new User({
    userName: studentName,
    email,
    password: hashedPassword,
    role: "student",
  });

  await user.save();

  const student = new Student({
    studentId,
    createAt: new Date(),
    adminId: req.user.id,
    userId: user.id,
    ...req.body,
  });

  await student.save();

  res.json({
    message: "Added Successfully",
    student,
  });
});

app.get("/my-student-profile", verifyToken, async (req, res) => {
  const student = await Student.findOne({
    userId: req.user.id,
  });

  if (!student) {
    return res.json({ message: "No Profile found" });
  }

  res.json(student);
});

app.put("/complete-profile", verifyToken, async (req, res) => {
  if (req.user.role !== "student")
    return res.status(404).json({ message: "Access Denied" });

  const { marks, attendance, status, joiningDate, ...allowedUpdates } =
    req.body;

  const updatedStudent = await Student.findOneAndUpdate(
    { userId: req.user.id },
    allowedUpdates,
    { new: true },
  );

  if (!updatedStudent) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json({
    message: "Profile Updated Successfully",
    updatedStudent,
  });
});

app.get("/students/single/:id", async (req, res) => {
  // student profile
  const student = await Student.findById(req.params.id);

  res.json(student);
});

app.get("/students/:adminId", async (req, res) => {
  try {
    const students = await Student.find({
      adminId: req.params.adminId,
    });
    res.json(students);
  } catch (err) {
    res.json({ message: "route error" });
  }
});

app.put("/students/:id", async (req, res) => {
  const formValues = req.body;

  const updatedStudent = await Student.findByIdAndUpdate(
    req.params.id,
    formValues,
    { new: true },
  );

  if (
    !updatedStudent.studentName.trim() ||
    !updatedStudent.email.trim() ||
    !updatedStudent.age.trim() ||
    !updatedStudent.sex.trim() ||
    !updatedStudent.course.trim() ||
    !updatedStudent.contact ||
    !updatedStudent.address ||
    !updatedStudent.dateOfBirth ||
    !updatedStudent.joiningDate ||
    !updatedStudent.status ||
    !updatedStudent.marks ||
    !updatedStudent.attendance
  ) {
    return res.status(400).json({ message: "Fill the required field" });
  }

  res.json({ message: "Updated Successfully", updatedStudent });
});

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(404).json({ message: "User not found" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpires = Date.now() + 5 * 60 * 1000;

  await user.save();

  await sendEmail(
    user.email,
    "OTP Sent Successfully",
    `
      <div>
        <h2>${user.otp}</h2>
        <p>OTP Expires in <b>5 minutes</b></p>
      </div>
      `,
  );

  res.json({ message: "OTP Sent" });
});

app.put("/verify-otp", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.otp !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  if (user.otpExpires < Date.now())
    return res.status(400).json({ mesage: "OTP Expired" });

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  user.password = hashedPassword;
  user.otp = null;
  user.otpExpires = null;

  await user.save();

  res.json({ message: "Reset Password Successfully" });
});
