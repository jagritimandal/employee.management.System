const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const employeeRoute = require('./routes/employee.route');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

// ✅ Enable CORS correctly (must come before routes)
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend's address
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Connect DB
connectDB();

// ✅ Routes
app.use('/employees', employeeRoute);

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
