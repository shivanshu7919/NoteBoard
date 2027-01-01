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
      <div className="h-full w-full" data-theme='forest' >
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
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
