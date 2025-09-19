import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Retrieve users from local storage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u: { email: string; password: string }) => u.email === email && u.password === password
    );
    if (user) {
      // Store logged-in user in local storage
      localStorage.setItem('currentUser', JSON.stringify(user));
      setError('');
      navigate('/categories'); // Redirect to Categories on successful login
    } else {
      setError('User not found or incorrect credentials');
    }
  };

  return (
    <div
      className="w-screen h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')] bg-cover bg-center bg-no-repeat p-4 relative"
      style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')" }}
    >
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-8 w-full max-w-md border border-white/20 animate-fadeIn">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Login</h2>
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
              className="w-full mt-1 p-3 bg-white/20 text-white placeholder-gray-300 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              placeholder="Enter your email"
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
              className="w-full mt-1 p-3 bg-white/20 text-white placeholder-gray-300 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 transform hover:scale-105"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-white">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-300 hover:text-blue-200">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;