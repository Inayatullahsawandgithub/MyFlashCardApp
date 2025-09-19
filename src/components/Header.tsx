import { Link, useNavigate, useLocation } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const location = useLocation(); // Added to check the current path
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAdmin');
    navigate('/login');
  };

  // Show Back to Categories link only if on /category/:id path
  const showBackToCategories = location.pathname.startsWith('/category/');

  return (
    <header className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white py-3 shadow-lg">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1 className="text-3xl font-extrabold tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-100 animate-pulse">
          FlashLearn Hub
        </h1>
        <nav>
          <ul className="flex space-x-6">
            {currentAdmin.email ? (
              <>
                <li>
                  <Link
                    to="/admin"
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow-md hover:bg-gray-700 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Admin Panel
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-700 text-white rounded-lg shadow-md hover:bg-red-600 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Logout (Admin)
                  </button>
                </li>
              </>
            ) : currentUser.email ? (
              <>
                
                {showBackToCategories && (
                  <li>
                    <Link
                      to="/categories"
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 ease-in-out"
                    >
                      Back to Categories
                    </Link>
                  </li>
                )}
                <li>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-700 text-white rounded-lg shadow-md hover:bg-red-600 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-500 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg shadow-md hover:bg-teal-500 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Signup
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin-login"
                    className="px-4 py-2 bg-yellow-600 text-white rounded-lg shadow-md hover:bg-yellow-500 transform hover:scale-105 transition-all duration-300 ease-in-out"
                  >
                    Admin
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;