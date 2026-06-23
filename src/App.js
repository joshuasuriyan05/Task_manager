import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskPage from './pages/TaskPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/tasks" element={<TaskPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
