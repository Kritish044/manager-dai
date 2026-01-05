import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';
import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src={logo} alt="logo" className="w-14 h-14 bg-white" />
            <p className="text-gray-400 text-sm mb-4">
              The proper footer will propeller time.com
              you more to make better choices and
              make even research forever.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <span className="text-black text-sm font-bold">f</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <span className="text-black text-sm font-bold">t</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <span className="text-black text-sm font-bold">in</span>
              </a>
              <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                <span className="text-black text-sm font-bold">yt</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Link</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> About
                </Link>
              </li>
              <li>
                <Link to="/expertise" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> Product
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Blog</h3>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> People Saying About Shelter
                </Link>
                <p className="text-xs text-gray-500 ml-4 mt-1">4 Nov, 2025</p>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center">
                  <span className="mr-2">›</span> People Saying About Shelter
                </Link>
                <p className="text-xs text-gray-500 ml-4 mt-1">4 Nov, 2025</p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mr-2 mt-1 shrink-0 text-[#E57373]" />
                <span>44 Danvers, NV City, USA 70-102</span>
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <Mail className="w-4 h-4 mr-2 shrink-0 text-[#E57373]" />
                <span>lormansyt@mmesy.uk</span>
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <Phone className="w-4 h-4 mr-2 shrink-0 text-[#E57373]" />
                <span>+1 (365)-965-8522</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-500 text-sm">© 2025 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
