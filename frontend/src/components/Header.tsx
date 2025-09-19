'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { usePathname } from 'next/navigation';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const pathname = usePathname();

  // Don't show header on dashboard or auth pages
  if (pathname === '/dashboard' || pathname === '/login') {
    return null;
  }

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="bg-blue-600 text-white px-3 py-2 rounded font-bold text-sm">
              TEST
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium">About us</a>
            <a href="#" className="text-blue-600 border-b-2 border-blue-600 pb-4 text-sm font-medium">Teams</a>
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Solutions</a>
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Blog</a>
          </nav>
          <div className="flex-shrink-0">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 text-sm">Welcome, {user?.name}</span>
                <Link 
                  href="/dashboard"
                  className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Dashboard
                  <i className="fas fa-chevron-right ml-2 text-xs"></i>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link 
                  href="/login"
                  className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link 
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
