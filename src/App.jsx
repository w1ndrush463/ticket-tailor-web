import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import CreateEvents from './pages/CreateEvents';
import Dashboard from './pages/Dashboard';
import ManageEvents from './pages/ManageEvents';
import Settings from './pages/Settings';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<CreateEvents />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/manage" element={<ManageEvents />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
