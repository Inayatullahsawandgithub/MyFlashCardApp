import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface User {
  name: string;
  email: string;
  purchasedCategories: number[];
}

interface PendingActivation {
  id: number;
  userEmail: string;
  categoryId: number;
  categoryName: string;
  receiptFileName: string;
  transactionId: string;
  status: 'pending' | 'activated';
}

interface Flashcard {
  id: number;
  front: string;
  back: string;
}

interface Category {
  id: number;
  name: string;
  flashcards: Flashcard[];
}

function AdminPanel() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [pendingActivations, setPendingActivations] = useState<PendingActivation[]>([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: 'Verbs',
      flashcards: [], // Populate with existing flashcards if needed
    },
    {
      id: 2,
      name: 'Nouns',
      flashcards: [],
    },
    {
      id: 3,
      name: 'Adjectives',
      flashcards: [],
    },
  ]);
  const [newFlashcard, setNewFlashcard] = useState({ categoryId: 0, front: '', back: '' });

  useEffect(() => {
    const currentAdmin = JSON.parse(localStorage.getItem('currentAdmin') || '{}');
    if (!currentAdmin.email) {
      navigate('/admin-login');
    }
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    setUsers(storedUsers);
    const storedPending = JSON.parse(localStorage.getItem('pendingActivations') || '[]');
    setPendingActivations(storedPending);
    // Load categories from local storage or default
    const storedCategories = JSON.parse(localStorage.getItem('categories') || JSON.stringify(categories));
    setCategories(storedCategories);
  }, [navigate]);

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const newUserObj = { ...newUser, purchasedCategories: [] };
    users.push(newUserObj);
    localStorage.setItem('users', JSON.stringify(users));
    setUsers([...users]);
    setNewUser({ name: '', email: '', password: '' });
    alert('New user created!');
  };

  const handleActivateCategory = (pending: PendingActivation) => {
    if (pending.status === 'activated') {
      alert('This category is already activated!');
      return;
    }
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex((u: User) => u.email === pending.userEmail);
    if (userIndex !== -1) {
      const user = users[userIndex];
      if (!user.purchasedCategories.includes(pending.categoryId)) {
        user.purchasedCategories.push(pending.categoryId);
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
        setUsers([...users]);

        let pendings = JSON.parse(localStorage.getItem('pendingActivations') || '[]');
        const pendingIndex = pendings.findIndex((p: PendingActivation) => p.id === pending.id);
        if (pendingIndex !== -1) {
          pendings[pendingIndex].status = 'activated';
          localStorage.setItem('pendingActivations', JSON.stringify(pendings));
          setPendingActivations([...pendings]);
        }
        alert(`Category ${pending.categoryName} activated for ${pending.userEmail}!`);
      }
    }
  };

  const handleAddFlashcard = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedCategories = categories.map(cat => {
      if (cat.id === newFlashcard.categoryId) {
        const newId = cat.flashcards.length + 1;
        return {
          ...cat,
          flashcards: [...cat.flashcards, { id: newId, front: newFlashcard.front, back: newFlashcard.back }],
        };
      }
      return cat;
    });
    setCategories(updatedCategories);
    localStorage.setItem('categories', JSON.stringify(updatedCategories));
    setNewFlashcard({ categoryId: 0, front: '', back: '' });
    alert('New flashcard added!');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentAdmin');
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="w-full bg-gray-800 rounded-lg shadow-lg p-6">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-blue-400">Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-300"
          >
            Logout
          </button>
        </header>

        {/* Create New User */}
        <div className="bg-gray-700 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Create New User</h2>
          <form onSubmit={handleCreateUser} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <input
              type="password"
              placeholder="Password"
              value={newUser.password}
              onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-all duration-300"
            >
              Create User
            </button>
          </form>
        </div>

        {/* View All Registered Users */}
        <div className="bg-gray-700 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">View All Registered Users</h2>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-600">
                <th className="p-2 border border-gray-500">Name</th>
                <th className="p-2 border border-gray-500">Email</th>
                <th className="p-2 border border-gray-500">Purchased Categories</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={index} className="bg-gray-800 hover:bg-gray-700 transition-all duration-300">
                  <td className="p-2 border border-gray-500">{user.name}</td>
                  <td className="p-2 border border-gray-500">{user.email}</td>
                  <td className="p-2 border border-gray-500">{user.purchasedCategories.join(', ') || 'None'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && <p className="text-gray-400 mt-4">No users registered yet.</p>}
        </div>

        {/* Pending Activations */}
        <div className="bg-gray-700 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Pending Activations</h2>
          <ul className="space-y-4">
            {pendingActivations.filter((p) => p.status === 'pending').map((pending) => (
              <li key={pending.id} className="p-4 bg-gray-800 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p><strong>User:</strong> {pending.userEmail}</p>
                    <p><strong>Category:</strong> {pending.categoryName} (ID: {pending.categoryId})</p>
                    <p><strong>Receipt:</strong> {pending.receiptFileName}</p>
                    <p><strong>Transaction ID:</strong> {pending.transactionId}</p>
                  </div>
                  <button
                    onClick={() => handleActivateCategory(pending)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-all duration-300"
                  >
                    Activate
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {pendingActivations.filter((p) => p.status === 'pending').length === 0 && (
            <p className="text-gray-400">No pending activations.</p>
          )}
        </div>

        {/* Add New Flashcard */}
        <div className="bg-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-white mb-4">Add New Flashcard</h2>
          <form onSubmit={handleAddFlashcard} className="space-y-4">
            <select
              value={newFlashcard.categoryId}
              onChange={(e) => setNewFlashcard({ ...newFlashcard, categoryId: parseInt(e.target.value) })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            >
              <option value={0}>Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Front Text"
              value={newFlashcard.front}
              onChange={(e) => setNewFlashcard({ ...newFlashcard, front: e.target.value })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <input
              type="text"
              placeholder="Back Text"
              value={newFlashcard.back}
              onChange={(e) => setNewFlashcard({ ...newFlashcard, back: e.target.value })}
              required
              className="w-full p-2 bg-gray-600 border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-all duration-300"
            >
              Add Flashcard
            </button>
          </form>
        </div>
      </div>
      <style>
        {`
          html, body {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            overflow-x: hidden;
          }
          #root, .App {
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
          }
          .min-h-screen {
            width: 100vw !important;
            min-height: 100vh !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .w-full {
            width: 100% !important;
            max-width: none !important;
          }
          @media (min-width: 1024px) {
            .w-full {
              padding-left: 2rem;
              padding-right: 2rem;
            }
          }
        `}
      </style>
    </div>
  );
}

export default AdminPanel;