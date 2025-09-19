import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './components/Login';
import Signup from './components/Signup';
import Categories from './components/Categories';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import FlashcardView from './components/FlashcardView';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/category/:id" element={<FlashcardView />} />
        <Route path="/" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        
      </Routes>
    </div>
  );
}

export default App;