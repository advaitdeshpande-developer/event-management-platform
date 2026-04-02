import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, Edit3, Loader, ClipboardList, Calendar } from 'lucide-react';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCreating, setIsCreating] = useState(false);
    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [capacity, setCapacity] = useState('');
    const [image, setImage] = useState('');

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

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', {
                title, description, date, capacity, image
            });
            setIsCreating(false);
            setTitle(''); setDescription(''); setDate(''); setCapacity(''); setImage('');
            fetchEvents();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this event?')) return;
        try {
            await api.delete(`/events/${id}`);
            fetchEvents();
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader className="animate-spin text-primary-500 w-10 h-10" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                    <div className="bg-primary-500/20 p-3 rounded-xl text-primary-400">
                        <ClipboardList size={28} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="text-slate-400">Manage platform events</p>
                    </div>
                </div>
                <button 
                    onClick={() => setIsCreating(!isCreating)}
                    className="bg-primary-600 hover:bg-primary-500 px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary-500/20 text-white font-medium"
                >
                    <Plus size={20} />
                    <span>{isCreating ? 'Cancel' : 'Create Event'}</span>
                </button>
            </div>

            {isCreating && (
                <div className="glass p-8 rounded-3xl mb-12 shadow-2xl animate-fade-in-up border border-primary-500/20">
                    <h2 className="text-2xl font-bold mb-6 text-primary-400">Add New Event</h2>
                    <form onSubmit={handleCreate} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Event Title</label>
                                <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" value={title} onChange={e => setTitle(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Date & Time</label>
                                <input required type="datetime-local" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" value={date} onChange={e => setDate(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Capacity</label>
                                <input required type="number" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" value={capacity} onChange={e => setCapacity(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Image URL</label>
                                <input type="url" placeholder="https://..." className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" value={image} onChange={e => setImage(e.target.value)} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                                <textarea required rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" value={description} onChange={e => setDescription(e.target.value)}></textarea>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button type="submit" className="bg-primary-600 hover:bg-primary-500 px-8 py-3 rounded-xl font-medium shadow-lg shadow-primary-500/20 transition-all text-white">Save Event</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-black/20 text-slate-300 border-b border-white/10">
                                <th className="p-5 font-semibold">Event Details</th>
                                <th className="p-5 font-semibold">Date</th>
                                <th className="p-5 font-semibold text-center">Capacity</th>
                                <th className="p-5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(event => (
                                <tr key={event.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                                                <img src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200'} alt={event.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg text-white mb-1">{event.title}</h3>
                                                <p className="text-slate-400 text-sm line-clamp-1 max-w-sm">{event.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5 text-slate-300 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-primary-400" />
                                            {new Date(event.date).toLocaleDateString()}
                                        </div>
                                    </td>
                                    <td className="p-5 text-center text-slate-300">
                                        <span className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium">{event.capacity}</span>
                                    </td>
                                    <td className="p-5 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <button className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors opacity-50 cursor-not-allowed" title="Not implemented in UI yet">
                                                <Edit3 size={18} />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(event.id)}
                                                className="p-2 text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {events.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="p-10 text-center text-slate-400">No events found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
