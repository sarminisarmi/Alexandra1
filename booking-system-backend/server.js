require('dotenv').config(); // Load .env file at the top
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// ❌ Remove spaces in route paths
const dashboardRoutes = require('./routes/dashboardRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const navigationRoutes = require('./routes/navigationRoutes');
const bookingRoutes = require("./routes/bookingRoutes");


console.log('MONGO_URI:', process.env.MONGO_URI); // Debug print

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Error:', err));

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin23') {
    res.json({ token: 'sample-token', user: { username, role: 'admin' } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/navigation', navigationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use("/api", bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
