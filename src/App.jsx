import { Outlet } from 'react-router-dom'
import { Navbar,Footer,Report_internship } from './components'
import Home from './pages/Home'
import { useState,useContext } from 'react'
import { Toaster } from 'react-hot-toast'
import {FormContext} from "./context/FormContext"
import './App.css'

function App() {

   const [isFormOpen,setIsFormOpen] = useState(false)
   
  return (
    <div>
      <div className='bg-animation'></div>
      <div className='min-h-screen  '>
      <FormContext.Provider value={{isFormOpen,setIsFormOpen}}>
        <Toaster position="top-center" reverseOrder={false} />
        <Navbar />
        <div className=''>
          {isFormOpen && <div className='w-full  fixed inset-0 flex justify-center items-center top-10 z-50 '>
        <div >

          <Report_internship />
        </div>
      </div>}
          <Outlet />
        </div>
        <Footer/>
    </FormContext.Provider>
      </div>
    </div>
  )
}

export default App
