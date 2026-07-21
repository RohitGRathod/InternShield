import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider,Route,createRoutesFromElements } from 'react-router-dom'


import Analyze from './pages/Analyze.jsx'
import Home from './pages/Home.jsx'
import Analysis_result from './pages/Analysis_result.jsx'
import Contact from './pages/Contact.jsx'
import About from './pages/About.jsx'

const router = createBrowserRouter((
  createRoutesFromElements(
    <Route path='/' element={<App/>} >
      <Route path='' element={<Home/>} />
      <Route path='/analyze' element={<Analyze/>} />
      <Route path='/analyze/analysis-result/:id' element={<Analysis_result/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='about-us' element={<About/>} />
      

    </Route>
  )
))
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
