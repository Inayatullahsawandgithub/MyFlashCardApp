import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded admin credentials (customize as needed)
    if (email === 'admin@example.com' && password === 'admin123') {
      localStorage.setItem('currentAdmin', JSON.stringify({ email }));
      setError('');
      navigate('/admin');
    } else {
      setError('Invalid admin credentials');
    }
  };

  return (
    <div
      className="w-screen h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1501139083538-0139583c060f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')] bg-cover bg-center bg-no-repeat p-4"
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md border border-white/20 animate-fadeIn">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Admin Login</h2>
        {error && (
          <div className="bg-red-600/80 text-white p-3 rounded-lg mb-4 text-center animate-slideUp">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 p-3 bg-white/20 text-white placeholder-gray-300 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-300"
              placeholder="Enter admin email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-white">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full mt-1 p-3 bg-white/20 text-white placeholder-gray-300 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-300"
              placeholder="Enter admin password"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all duration-300 transform hover:scale-105"
          >
            Admin Login
          </button>
        </form>
        <p className="mt-4 text-center text-white">
          Back to user login?{' '}
          <Link to="/login" className="text-red-300 hover:text-red-200">
            User Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;