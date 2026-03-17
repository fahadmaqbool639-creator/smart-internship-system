import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pagaes/Register';
import Login from './pagaes/Login';
import Profile from './pagaes/Profile';
import CompanyRegister from './CompanyRegister';
import CompanyLogin from './CompanyLogin';
import CompanyProfile from './CompanyProfile';
import PostTask from './PostTask';
import BrowseTasks from './BrowseTasks';

function App() {
  return (
    <Router>
      <Routes>
        {/* Student Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/tasks" element={<BrowseTasks />} />

        {/* Company Routes */}
        <Route path="/company/register" element={<CompanyRegister />} />
        <Route path="/company/login" element={<CompanyLogin />} />
        <Route path="/company/profile" element={<CompanyProfile />} />
        <Route path="/company/tasks" element={<PostTask />} />

        {/* Default */}
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
