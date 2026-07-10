import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Heart, LogOut } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { currentUser, isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Departments', path: '/departments' },
    { name: 'Doctors', path: '/doctors' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <Heart className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
            <span className="font-bold text-2xl md:text-xl lg:text-2xl tracking-tight text-gray-900">FirstMed Hospitals<span className="text-primary">.</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === link.path ? 'text-primary' : 'text-gray-600'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center space-x-4 border-l border-gray-200 pl-6">
              {isAdmin && (
                <Link to="/admin">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                    Admin Portal
                  </Button>
                </Link>
              )}
              {currentUser ? (
                <>
                  <span className="text-sm font-medium text-gray-700 hidden lg:inline-block">
                    {currentUser.email}
                  </span>
                  <button onClick={logout} className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50" title="Logout">
                    <LogOut className="h-5 w-5" />
                  </button>
                  <Link to="/appointment">
                    <Button>Book Appointment</Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                    Log in
                  </Link>
                  <Link to="/signup">
                    <Button>Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass absolute top-full left-0 w-full border-t border-gray-100 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-3 rounded-md text-base font-medium ${location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-gray-700 hover:text-primary hover:bg-gray-50'}`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 px-3 border-t border-gray-100 mt-2 space-y-3">
              {isAdmin && (
                <Link to="/admin" className="w-full block">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">Admin Portal</Button>
                </Link>
              )}
              {currentUser ? (
                <>
                  <div className="text-sm font-medium text-gray-500 px-3 py-2">
                    Logged in as {currentUser.email}
                  </div>
                  <Link to="/appointment" className="w-full block">
                    <Button className="w-full">Book Appointment</Button>
                  </Link>
                  <button onClick={logout} className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-500 font-medium hover:bg-red-50 rounded-md transition-colors">
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="w-full block">
                    <Button variant="outline" className="w-full bg-white">Log in</Button>
                  </Link>
                  <Link to="/signup" className="w-full block mt-2">
                    <Button className="w-full">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
