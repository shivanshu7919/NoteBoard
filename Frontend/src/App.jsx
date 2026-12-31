import { useState } from 'react'
import { Route,Routes } from 'react-router'
import './App.css'
import HomePage from './Pages/HomePage'
import CreatePage from './Pages/CreatePage'
import NoteDetailPage from './Pages/NoteDetailPage'
import toast from 'react-hot-toast'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div data-theme='forest' >

        <button className='btn btn-outline'>click me</button>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path='/note/:id' element={<NoteDetailPage/>} />
        </Routes>
      </div>
    </>
  )
}

export default App
