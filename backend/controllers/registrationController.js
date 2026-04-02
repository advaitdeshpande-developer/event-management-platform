const { events, registrations, users, generateId } = require('../store/data');

const registerForEvent = (req, res) => {
    try {
        const { eventId } = req.params;
        const userId = req.user.id;

        const event = events.find(e => e.id === eventId);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        const existingRegistration = registrations.find(r => r.userId === userId && r.eventId === eventId);
        if (existingRegistration) return res.status(400).json({ message: 'Already registered for this event' });

        const eventRegistrations = registrations.filter(r => r.eventId === eventId);
        if (eventRegistrations.length >= event.capacity) {
            return res.status(400).json({ message: 'Event is full' });
        }

        const newRegistration = {
            id: generateId(),
            userId,
            eventId,
            registeredAt: new Date().toISOString()
        };

        registrations.push(newRegistration);
        res.status(201).json(newRegistration);
    } catch (err) {
        res.status(500).json({ message: 'Error registering for event' });
    }
};

const getUserRegistrations = (req, res) => {
    try {
        const userId = req.user.id;
        const userRegistrations = registrations.filter(r => r.userId === userId);
        
        const populated = userRegistrations.map(reg => {
            const event = events.find(e => e.id === reg.eventId);
            return { ...reg, event };
        }).filter(reg => reg.event);

        res.status(200).json(populated);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching registrations' });
    }
};

module.exports = { registerForEvent, getUserRegistrations };
