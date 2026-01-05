import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="logo" className="w-14 h-14 rounded-full" />
          </Link>

          <div className="flex space-x-8">
            <Link
              to="/projects"
              className="text-black font-bold hover:text-gray-600 transition-colors uppercase tracking-wide"
            >
              Projects
            </Link>
            <Link
              to="/expertise"
              className="text-black font-bold hover:text-gray-600 transition-colors uppercase tracking-wide"
            >
              Expertise
            </Link>
            <Link
              to="/careers"
              className="text-black font-bold hover:text-gray-600 transition-colors uppercase tracking-wide"
            >
              Careers
            </Link>
            <Link
              to="/about"
              className="text-black font-bold hover:text-gray-600 transition-colors uppercase tracking-wide"
            >
              About Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
