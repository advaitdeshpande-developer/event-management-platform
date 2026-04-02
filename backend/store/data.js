const users = [];
const events = [];
const registrations = [];

const bcrypt = require('bcrypt');

const seedData = async () => {
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    users.push({
        id: 'user_1',
        name: 'Admin User',
        email: 'admin@test.com',
        password: adminPassword,
        role: 'admin'
    });

    const userPassword = await bcrypt.hash('user123', salt);
    users.push({
        id: 'user_2',
        name: 'Test User',
        email: 'user@test.com',
        password: userPassword,
        role: 'user'
    });

    events.push({
        id: 'event_1',
        title: 'Global Tech Summit 2026',
        description: 'Explore the future of AI, Agentic Coding, and modern web architectures. Featuring talks from top experts.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(), // 30 days from now
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
        capacity: 500
    });
    
    events.push({
        id: 'event_2',
        title: 'Creative Design Masterclass',
        description: 'Interactive workshops exploring rich aesthetics, glassmorphism, and dynamic layout constraints.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 45).toISOString(),
        image: 'https://images.unsplash.com/photo-1515524738708-327f6b0037a7?w=1200&q=80',
        capacity: 100
    });
    
    events.push({
        id: 'event_3',
        title: 'Web Security Workshop',
        description: 'A deep dive into securing REST APIs, protecting against OWASP top 10, and managing OAuth strategies.',
        date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 60).toISOString(),
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
        capacity: 50
    });
};

seedData();

const generateId = () => Math.random().toString(36).substr(2, 9);

module.exports = {
    users,
    events,
    registrations,
    generateId
};
