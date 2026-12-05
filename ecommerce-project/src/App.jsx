import { Routes } from 'react-router';
import { Homepage } from './pages/HomePage';
import './App.css'

function App() {
  return (
    <Routes>
      <Routes index element={<Homepage />} />
      <Routes path="/" element={<Homepage />} />
    </Routes>
  )
}

export default App
