import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, Users } from 'lucide-react';

const EventCard = ({ event }) => {
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    });

    return (
        <div className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/20 flex flex-col h-full">
            <div className="h-48 overflow-hidden relative shrink-0">
                <img 
                    src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <Users size={14} className="text-primary-400" />
                    <span>{event.capacity} seats</span>
                </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-primary-400 text-sm mb-3 font-medium">
                    <CalendarIcon size={16} />
                    <span>{formattedDate}</span>
                </div>
                
                <h3 className="text-xl font-bold mb-2 line-clamp-1">{event.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-6 flex-grow">
                    {event.description}
                </p>
                
                <Link 
                    to={`/event/${event.id}`} 
                    className="block w-full mt-auto py-3 text-center bg-white/5 hover:bg-primary-600 border border-white/10 hover:border-transparent rounded-xl transition-all font-medium"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default EventCard;
