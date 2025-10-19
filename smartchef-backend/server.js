const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');


app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ message: '¡Backend de SmartChef funcionando!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});