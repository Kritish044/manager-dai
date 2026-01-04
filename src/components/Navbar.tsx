import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <div className="w-12 h-12 bg-[#1A1A1A] flex items-center justify-center transform rotate-45">
              <div className="transform -rotate-45">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 12 L16 8 L24 12 L24 20 L16 24 L8 20 Z" fill="#E57373" />
                  <path d="M12 14 L16 12 L20 14 L20 18 L16 20 L12 18 Z" fill="white" />
                </svg>
              </div>
            </div>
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
