
'use client';

import { usePathname } from 'next/navigation';

const Footer = () => {
  const pathname = usePathname();

  // Don't show footer on dashboard or auth pages
  if (pathname === '/dashboard' || pathname === '/login') {
    return null;
  }

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <div className="bg-blue-600 text-white px-3 py-2 rounded font-bold text-sm inline-block mb-3">
              TEST
            </div>
            <p className="text-gray-400 text-sm mb-3">Follow us on our links</p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">Home</h4>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">About Us</h4>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Integrations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3 text-sm">Our Contact</h4>
            <ul className="space-y-1 mb-3">
              <li className="text-gray-400 text-sm flex items-center">
                <i className="fas fa-envelope mr-2 text-xs"></i>
                dokanproject.as
              </li>
              <li className="text-gray-400 text-sm flex items-center">
                <i className="fas fa-phone mr-2 text-xs"></i>
                +999-234-264
              </li>
              <li className="text-gray-400 text-sm flex items-center">
                <i className="fas fa-map-marker-alt mr-2 text-xs"></i>
                Saudi Arabia, Jeddah
              </li>
            </ul>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms & Policies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-6 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
            <p className="text-gray-400">© 2024 Dokanpay. All rights reserved.</p>
            <div className="flex space-x-4 mt-2 sm:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">GDPR</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
