require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { auth, adminAuth } = require('./middleware/auth');
const authController = require('./controllers/authController');
const eventController = require('./controllers/eventController');
const registrationController = require('./controllers/registrationController');

const app = express();

app.use(cors());
app.use(express.json());

// Auth routes
app.post('/auth/signup', authController.signup);
app.post('/auth/login', authController.login);

// Event routes
app.get('/events', eventController.getEvents);
app.post('/events', adminAuth, eventController.createEvent);
app.put('/events/:id', adminAuth, eventController.updateEvent);
app.delete('/events/:id', adminAuth, eventController.deleteEvent);

// Registration routes
app.post('/register/:eventId', auth, registrationController.registerForEvent);
app.get('/dashboard/user', auth, registrationController.getUserRegistrations);

app.get('/dashboard/admin', adminAuth, (req, res) => {
    const { events, registrations } = require('./store/data');
    res.json({ events, registrations });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
