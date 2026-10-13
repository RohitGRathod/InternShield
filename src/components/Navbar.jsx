import React, { useContext } from 'react'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router'
import { FormContext } from '../context/FormContext'
import logo from '/Logo.png'
import ReportLogo from '/report_logo.png'
function Navbar() {
    const { setIsFormOpen, isFormOpen } = useContext(FormContext)
    const navigate = useNavigate()
    const navItems = [
        {
            name: "Home",
            slug: "/"
        },
        {
            name: "Analyze",
            slug: "/analyze"
        }
    ]
    const location = useLocation()
    const currentPath = location.pathname

    const handleNavigation = (slug) => (
        navigate(slug)
    )
    return (
        <div className='w-full h-20 bg-[#0A0F1E73] backdrop-blur-[18px] sticky rounded-b-lg   text-[#F5F5F5]  px-2 md:px-6 lg:px-10 flex justify-around items-center'>
            <div className='flex justify-center items-center'>
                <img src={logo} alt="InternShield logo" className='w-30 h-30 object-contain rounded-full' />
            </div>
            <div className='w-full flex items-center gap-5 lg:gap-10 pl-10'>
                {

                    navItems.map((item) => (
                        <div key={item.slug} className={`cursor-pointer text-xl font-semibold ${currentPath === item.slug ? " text-[#C99A3E]" : ""}`} onClick={() => handleNavigation(item.slug)}>
                            {item.name}
                        </div>
                    ))
                }
            </div>
            <div className={` ${isFormOpen ? "hidden" : "flex"} justify-center items-center`}>

                <button className='bg-[#F59E0B]  hover:bg-[#D97706] px-4 py-2 rounded-xl font-semibold text-center text-white flex justify-center items-center ' onClick={() => setIsFormOpen(true)} >Report
                    <img src={ReportLogo} alt="Report logo" className='w-5 h-5 ml-2' />
                </button>

            </div>

        </div>
    )
}

export default Navbar
