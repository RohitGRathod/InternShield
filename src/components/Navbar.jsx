import React from 'react'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router'
import logo from '/Logo.png'
function Navbar() {
    const navigate = useNavigate()
    const navItems = [
        {
            name : "Home",
            slug : "/"
        },
        {
            name : "Analyze",
            slug : "/analyze"
        }
    ]
    const location = useLocation()
    const currentPath = location.pathname

    const handleNavigation = (slug) => (
        navigate(slug)
    )
  return (
    <div className='w-full h-20 bg-[#0A0F1E73] backdrop-blur-[18px] sticky rounded-b-lg   text-[#F5F5F5]  px-10 flex items-center'>
        <div className='flex justify-center items-center'>
            <img src={logo} alt="InternShield logo" className='w-30 h-30 object-contain rounded-full' />
        </div>
        <div className='w-full flex gap-10 pl-10'>
            {
                 
                navItems.map((item)=>(
                    <div key={item.slug} className={`cursor-pointer text-xl font-semibold ${currentPath === item.slug ? " text-[#C99A3E]" : ""}`} onClick={()=>handleNavigation(item.slug)}>
                        {item.name}
                    </div> 
                ))
            }
        </div>
      
    </div>
  )
}

export default Navbar
