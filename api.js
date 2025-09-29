// api.js 
const express = require('express');
const mongoose = require('mongoose');
const os = require('os'); 
require('dotenv').config(); 

const Sensor = require('./models/sensor'); 

const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// --- MongoDB Connection ---
const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
    console.error("MONGO_URI not found in environment variables. Please create a .env file.");
    process.exit(1);
}
mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));


// --- API Endpoints ---

// CREATE: a new sensor reading
app.post('/', async (req, res) => {
    const low = 10;
    const high = 40;
    const reading = Math.floor(Math.random() * (high - low) + low);

    const newSensor = new Sensor({
        name: "temperaturesensor",
        address: "221 Burwood Hwy, Burwood VIC 3125",
        time: Date.now(),
        temperature: reading
    });

    try {
        const doc = await newSensor.save();
        console.log(`[${os.hostname()}] Saved new sensor reading to DB.`);
        res.setHeader('X-Served-By', os.hostname());
        res.status(201).send(doc);
    } catch (error) {
        res.status(500).send({ message: "Error saving to DB", error });
    }
});

// READ: all sensor readings
app.get('/', async (req, res) => {
    try {
        const all = await Sensor.find({});
        res.setHeader('X-Served-By', os.hostname());
        res.send(all);
    } catch (error) {
        res.status(500).send({ message: "Error fetching from DB", error });
    }
});

// HEALTH CHECK Endpoint for the Load Balancer
app.get('/health', (req, res) => {
    res.status(200).send({
        status: 'UP',
        hostname: os.hostname() 
    });
});


app.listen(port, () => {
    console.log(`API server listening on port ${port} on host ${os.hostname()}`);
});