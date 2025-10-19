import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'

function App() {

  return (
    <div className='mx-2 sm:mx-[5%]'>
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App
