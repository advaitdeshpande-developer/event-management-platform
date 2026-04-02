import { useState, useEffect } from 'react';
import api from '../api/axios';
import EventCard from '../components/EventCard';
import { Ticket, Loader, MapPin } from 'lucide-react';

const UserDashboard = () => {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRegistrations = async () => {
            try {
                const res = await api.get('/dashboard/user');
                setRegistrations(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchRegistrations();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader className="animate-spin text-primary-500 w-10 h-10" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center gap-3 mb-10 border-b border-white/10 pb-6 animate-fade-in">
                <div className="bg-primary-500/20 p-3 rounded-xl text-primary-400">
                    <Ticket size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">My Tickets</h1>
                    <p className="text-slate-400">Manage your registered events</p>
                </div>
            </div>

            {registrations.length === 0 ? (
                <div className="text-center py-20 glass rounded-3xl animate-fade-in-up border border-white/10">
                    <MapPin size={64} className="mx-auto text-slate-500 mb-6 opacity-30" />
                    <h2 className="text-3xl font-bold text-slate-300 mb-3">No Adventures Yet</h2>
                    <p className="text-slate-400 text-lg">Discover and sign up for upcoming events.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {registrations.map((reg) => (
                        <EventCard key={reg.id} event={reg.event} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
