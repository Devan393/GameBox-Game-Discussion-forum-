import { useState } from 'react'
import './App.css'
import Navbar from './Navbar/Navbar'
import Homepage from './Pages/Homepage'
import Profile from './Pages/Profile'
import {BrowserRouter,
  Routes,
  Route,
  useParams,
  useNavigate,
  useLocation
} from 'react-router-dom'
import GameList from './Pages/GameList'
import Landing from './Pages/Landing'
import AddGame from './Pages/AddGame'
import GameDetail from './Pages/Gamedetails'



function Layout() {
  const location = useLocation()
  const hideNavbar = location.pathname ==="/" || location.pathname ==="/addGame"


  return (
    <>
      
        {!hideNavbar && <Navbar/>}
        <Routes>
          <Route path="/addGame" element={<AddGame />} />
          <Route path="/" element={<Landing />} />
          <Route path="/gamelist/:id" element={<GameDetail />} />
          <Route path="/home" element={<Homepage />} />
          <Route path='/gamelist' element={<GameList />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      
    </>
  )
  
}

function App(){
  return (<BrowserRouter>
    <Layout/>
  </BrowserRouter>
  )
}

export default App
