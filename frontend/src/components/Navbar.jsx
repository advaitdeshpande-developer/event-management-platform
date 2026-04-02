import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Calendar, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="sticky top-0 z-50 glass border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                    <Calendar className="text-primary-500" size={28} />
                    <span className="gradient-text">Eventify</span>
                </Link>

                <div className="flex items-center gap-4 md:gap-6">
                    {user ? (
                        <>
                            <Link 
                                to={user.role === 'admin' ? '/dashboard/admin' : '/dashboard/user'}
                                className="flex items-center gap-2 hover:text-primary-400 transition-colors bg-white/5 px-4 py-2 rounded-full"
                            >
                                <User size={18} />
                                <span className="hidden md:inline">{user.name}</span>
                            </Link>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 px-4 py-2 rounded-full transition-all"
                            >
                                <LogOut size={18} />
                                <span className="hidden md:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-primary-400 transition-colors font-medium">Login</Link>
                            <Link to="/signup" className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-full transition-all shadow-lg shadow-primary-500/20 font-medium">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
