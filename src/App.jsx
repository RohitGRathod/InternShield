import { Outlet } from 'react-router-dom'
import { Navbar,Footer } from './components'
import Home from './pages/Home'
import './App.css'
function App() {


  return (
    <div>
      <div className='bg-animation'></div>
      <div className='min-h-screen  '>

        <Navbar />
        <div className=''>
          <Outlet />
        </div>
        <Footer/>
      </div>
    </div>
  )
}

export default App
