const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');
const employeeRoutes = require('./routes/employeeRoutes');


dotenv.config();
const app = express();
app.use(cors());
const port = process.env.PORT || 8000;
const mongoURI = process.env.MONGO_URI;

// Middleware to parse JSON requests
app.use(express.json());
app.use(bodyParser.json());

mongoose.connect(mongoURI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
})

app.use('/api', employeeRoutes);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})