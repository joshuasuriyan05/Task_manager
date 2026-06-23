import logo from './logo.svg';
import './App.css';
import {BroswerRouter, Routes, Route} from 'react-router-dom';
import TaskPage from './pages/TaskPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/tasks' element={TaskPage}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
