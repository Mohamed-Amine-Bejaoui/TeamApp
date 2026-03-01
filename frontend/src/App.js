import './App.css';
import Login from './components/login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/home';
import Register from './components/register';
import Profile from './components/profile';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* This path="/" ensures the Login shows up immediately at the start */}
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;