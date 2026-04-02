import { useState, useEffect } from 'react';
import api from '../api/axios';
import EventCard from '../components/EventCard';
import { Sparkles, Loader } from 'lucide-react';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await api.get('/events');
                setEvents(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader className="animate-spin text-primary-500 w-10 h-10" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center mb-20 animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
                    Discover <span className="gradient-text">Extraordinary</span> Events
                </h1>
                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                    Join the most innovative conferences, masterclasses, and workshops around the globe. Secure your spot today.
                </p>
            </div>

            <div className="flex items-center gap-3 mb-10 text-2xl font-bold border-b border-white/10 pb-4">
                <Sparkles className="text-primary-400" size={28} />
                <h2>Upcoming Events</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default Home;
