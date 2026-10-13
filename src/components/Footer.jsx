import React from 'react'

import { useNavigate } from 'react-router'

import logo from "/Logo.png"

function Footer() {
  const links = [
    {
      name: "Home",
      slug: "/"
    },
    {
      name: "About Us",
      slug: "/about-us"
    },
    {
      name: "Contact",
      slug: "contact"
    }
  ]
  const navigate = useNavigate()
  return (
    <div className='w-full flex flex-wrap justify-center items-center p-10 bg-[#0B1224] text-[#B6C2D1] border-t mt-5  border-[#e2b46040]'>
      <div className='w-full grid grid-cols-1 md:grid-cols-2 justify-items-center'>

        {/* Aside section 1 */}
        <div className='flex flex-wrap justify-center items-center'>
          {/* Logo and name */}
          <div className='w-full flex items-center justify-center    '>
            <img src={logo} alt="Internshield-logo" className='w-35 h-35 object-contain' />
            <h1 className='text-4xl text-[#FFFFFF] '>InternShield</h1>
          </div>
          {/* description */}
          <div className='text-lg md:w-1/2 p-2'>
            We protect students and job seekers by exposing scam internships and highlighting real opportunities.
          </div>
        </div>

        {/* Aside section 2 */}
        <div className=' flex justify-center items-center mt-3 md:mt-0'>
          <div>
            <h2 className='font-bold text-xl py-3'>Quick Links</h2>
            {
              links.map((item, index) => (
                <div key={index} className='text-[#D4DEE8] cursor-pointer hover:text-[#E2B460]' onClick={() => (navigate(item.slug))}>
                  {item.name}
                </div>
              ))
            }
          </div>

        </div>
      </div>
      <div className='border-t-2 mt-5 w-full text-[#7A869A] border-[rgba(255,255,255,0.08)] p-4 flex justify-center items-center'>
        <p>
          © 2026 InternShield. Developed by Rohit Rathod.
        </p>
      </div>

    </div>
  )
}

export default Footer
