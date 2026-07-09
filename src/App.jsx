import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './pages/Home'
import { Outlet } from 'react-router-dom'
import { Navbar,Footer } from './components'
function App() {


  return (
    <div>
      <div className='bg-animation'></div>
      <div className='min-h-screen  '>

        <Navbar />
        <div className='p-20'>
          <Outlet />
        </div>
        <Footer/>
      </div>
    </div>
  )
}

export default App
