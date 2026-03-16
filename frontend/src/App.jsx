import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pagaes/Register';
import Login from './pagaes/Login';
import Profile from './pagaes/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;