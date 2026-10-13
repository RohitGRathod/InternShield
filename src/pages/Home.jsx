import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

import useAnalyze from '../hooks/useAnalyze'
import { Analyze_with_url, How_we_work, Report_internship,Flags_we_detect } from '../components'

import '../App.css'
import tick from "/check.png"
import indeedLogo from "/indeed-logo.png"
import internshalaLogo from "/internshala_logo.png"
import unstopLogo from "/unstop-logo.webp"
import { FormContext } from '../context/FormContext'

function Platform_support({ Img, heading }) {
  return (
    <div className='w-30 md:w-35 md:h-45 lg:w-50 h-40 lg:h-50 p-2 flex justify-center items-center flex-col gap-3 bg-[#ffffff08] border rounded-lg border-[#ffffff0f] hover:-translate-y-1  '>
      <img src={Img} alt="" className='w-20 lg:w-30 h-20 lg:h-30 object-contain' />
      <h1 className='text-xl text-center font-bold'>{heading}</h1>
    </div>
  )
}

function Home() {

  // For analyzing using url
  const analyzeHook = useAnalyze()
  const { setIsFormOpen, isFormOpen } = useContext(FormContext)
  
  const { loading, result } = analyzeHook
  const navigate = useNavigate()
  useEffect(() => {
    if (result)
      navigate(`analyze/analysis-result/${result.id}`)
  }, [result, navigate])

  // Loading while analyzing
  if (loading) {
    return (
      <div className='w-full text-[#b9d6f2] flex justify-center  min-h-screen gap-4'>
        <div className='w-full p-5  lg:w-3/4'>
          <div className='w-full h-[50vh] flex justify-center items-center'>
            <span class="loader"></span>
          </div>
        </div>
      </div>
    )
  }

  const platformSupport = [
    {
      Img: unstopLogo,
      heading: "Unstop"
    },
    {
      Img: internshalaLogo,
      heading: "InternShala"
    },
    {
      Img: indeedLogo,
      heading: "Indeed"
    },
  ]
  const infoOpt = [
    "Free and Secure",
    "No Login Required",
    "Instant Results"
  ]
  return (
    <div className='flex justify-center items-center'>
      
      <div className={`text-[#F5F5F5] w-80 lg:w-full min-h-screen mt-35  ${isFormOpen ? "blur-sm" : ""}`}>
        {/* Section 1 A: Hero section */}
        <div className="hero-section flex items-center justify-center">

          <div className="description-and-title w-full  flex flex-col justify-center items-center">
            <h1 className='text-3xl text-center'>Welcome to <span className='font-bold font-sans text-[#B0B0B0]'>INTERNSHIELD</span></h1>
            <p className='text-2xl text-[#FF6F00]  pt-4 text-center'>Verify Every Internship Before You Apply.</p>
            <div className='flex justify-center items-center  text-center mt-4'>
              <p className='w-full md:w-2/3 text-xl text-center'>Analyze internship postings, company details, and recruiter information to identify warning signs before you invest your time or share your personal information.</p>

            </div>

          </div>
        </div>

        {/* Section 1 B : Input to analyze with url */}
        <div className='mt-5 w-full'>
          <Analyze_with_url {...analyzeHook} />

        </div>

        {/* Section 1 C : trust showing options */}
        <div className='w-1/2  mt-10 grid grid-cols-1 md:grid-cols-3 justify-self-center gap-2'>
          {
            infoOpt.map((item, index) => (
              <div key={index} className='w-full flex justify-center items-center gap-1'>
                <img src={tick} alt="check" className='w-5 h-5 object-contain' />
                <p >{item}</p>
              </div>
            ))
          }
        </div>

        {/* Section 2 */}
        {/* platform we support */}
        <div className=' bg-linear-to-b from-[#08101F] via-[#0D162A] to-[#111C30] p-2 md:p-5 lg:p-10 mt-20 md:mt-40 flex flex-wrap justify-center items-center rounded-xl'>
          <div className='w-full p-5'>
            <h1 className='w-full text-3xl text-center font-bold'>Analyze Internships From Your Favorite Platforms</h1>
            <p className='text-lg pt-3 text-center'>Verify internship listings from popular job boards and company career pages in one place.</p>
          </div>
          <div className='w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center'>

            {
              platformSupport.map((item, index) => (
                <div key={index} className='m-2'>
                  <Platform_support {...item} />
                </div>
              ))
            }
          </div>
          <div className='text-sm p-3 mt-5 w-full text-center'>
            *InternShield is an independent analysis tool and is not affiliated with these platforms.
          </div>
        </div>

        {/* Section 3 */}
        {/* how we work */}
        <div className='mt-5 '>
          <How_we_work />
        </div>

        {/* Section 4 */}
        {/* Red Flags we detect */}
        <div className='mt-5'>
          <Flags_we_detect />
        </div>
      </div>
    </div>
  )
}

export default Home
