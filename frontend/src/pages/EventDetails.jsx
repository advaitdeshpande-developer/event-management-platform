import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../contexts/AuthContext';
import { Calendar, Users, Info, Loader, ArrowLeft } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get('/events');
                const found = res.data.find(e => e.id === id);
                setEvent(found);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setRegistering(true);
        setMessage('');

        try {
            await api.post(`/register/${id}`);
            setMessage({ type: 'success', text: 'Successfully registered for this event!' });
        } catch (err) {
            setMessage({ 
                type: 'error', 
                text: err.response?.data?.message || 'Failed to register' 
            });
        } finally {
            setRegistering(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[50vh]">
                <Loader className="animate-spin text-primary-500 w-10 h-10" />
            </div>
        );
    }

    if (!event) return <div className="text-center mt-20 text-xl text-slate-400">Event not found</div>;

    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-slate-400 hover:text-primary-400 transition-colors mb-8"
            >
                <ArrowLeft size={20} />
                <span>Back</span>
            </button>

            <div className="glass rounded-3xl overflow-hidden shadow-2xl">
                <div className="h-64 md:h-96 w-full relative">
                    <img 
                        src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'} 
                        alt={event.title} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
                </div>

                <div className="p-8 md:p-12 relative -mt-20">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl inline-block mb-6">
                        <div className="flex flex-wrap gap-8">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary-500/20 p-3 rounded-xl text-primary-400">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400">Date & Time</p>
                                    <p className="font-semibold">{formattedDate}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="bg-primary-500/20 p-3 rounded-xl text-primary-400">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-400">Capacity</p>
                                    <p className="font-semibold">{event.capacity} Attendees</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{event.title}</h1>
                    
                    <div className="prose prose-invert max-w-none mb-12">
                        <h3 className="flex items-center gap-2 text-xl font-semibold mb-4 text-primary-400">
                            <Info size={24} />
                            <span>About this Event</span>
                        </h3>
                        <p className="text-slate-300 text-lg leading-relaxed">{event.description}</p>
                    </div>

                    {message && (
                        <div className={`p-4 rounded-xl mb-6 font-medium bg-opacity-10 border ${
                            message.type === 'success' 
                                ? 'bg-emerald-500 text-emerald-400 border-emerald-500/30' 
                                : 'bg-red-500 text-red-500 border-red-500/30'
                        }`}>
                            {message.text}
                        </div>
                    )}

                    <button 
                        onClick={handleRegister}
                        disabled={registering || user?.role === 'admin'}
                        className="w-full md:w-auto px-10 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                    >
                        {registering ? <Loader className="animate-spin" /> : null}
                        <span>{user?.role === 'admin' ? 'Admins cannot register' : 'Register Now'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
