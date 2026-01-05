import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

function Navbar() {
  return (
    <nav className="bg-[#EDF2F4] shadow-sm">
      <div className="max-w-7xl mx-auto  relative flex">
        <div className="flex  items-center h-20">
          <Link to="/" className="flex items-start">
            <img src={logo} alt="logo" className="w-14 h-14 " />
          </Link>

          <div className="flex space-x-8 absolute left-1/2 -translate-x-1/2">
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
