const { events, generateId } = require('../store/data');

const getEvents = (req, res) => {
    res.status(200).json(events);
};

const createEvent = (req, res) => {
    try {
        const { title, description, date, image, capacity } = req.body;
        const newEvent = {
            id: generateId(),
            title,
            description,
            date,
            image,
            capacity: parseInt(capacity) || 0
        };
        events.push(newEvent);
        res.status(201).json(newEvent);
    } catch (err) {
        res.status(500).json({ message: 'Error creating event' });
    }
};

const updateEvent = (req, res) => {
    try {
        const { id } = req.params;
        const eventIndex = events.findIndex(e => e.id === id);
        if (eventIndex === -1) return res.status(404).json({ message: 'Event not found' });

        const updatedEvent = { ...events[eventIndex], ...req.body };
        events[eventIndex] = updatedEvent;
        res.status(200).json(updatedEvent);
    } catch (err) {
        res.status(500).json({ message: 'Error updating event' });
    }
};

const deleteEvent = (req, res) => {
    try {
        const { id } = req.params;
        const eventIndex = events.findIndex(e => e.id === id);
        if (eventIndex === -1) return res.status(404).json({ message: 'Event not found' });

        events.splice(eventIndex, 1);
        res.status(200).json({ message: 'Event deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting event' });
    }
};

module.exports = { getEvents, createEvent, updateEvent, deleteEvent };
