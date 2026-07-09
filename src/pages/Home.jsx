import React from 'react'
import hero1 from "/h3.png"
import '../App.css'
import { Analyze_with_url } from '../components'
function Home() {
  return (
    <div className='text-[#F5F5F5]  min-h-screen pt-25'>
      <div className="hero-section flex items-center justify-center">

        <div className="description-and-title w-full  flex flex-col justify-center items-center">
          <h1 className='text-3xl text-center'>Welcome to <span className='font-bold font-sans text-[#B0B0B0]'>INTERNSHIELD</span></h1>
          <p className='text-2xl text-[#FF6F00]  pt-4 text-center'>Verify Every Internship Before You Apply.</p>
          <div className='flex justify-center items-center  text-center mt-4'>
            <p className='w-2/3 text-xl text-center'>Analyze internship postings, company details, and recruiter information to identify warning signs before you invest your time or share your personal information.</p>

          </div>

        </div>
      </div>
      <div className='mt-10 w-full'>
        <Analyze_with_url />
      </div>
    </div>
  )
}

export default Home
