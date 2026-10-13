import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router'

import "../App.css"

import { Trust_meter, Flags_we_detect } from '../components'
import useGetInternship from '../hooks/useGetInternship'

import { FormContext } from '../context/FormContext'

function Result_analysis_box({ title, sub_text }) {
  return (
    <div className='w-40 md:w-50 h-22.5 md:h-25 rounded-xl bg-[#410b0297] p-5 text-center flex flex-col justify-center items-center gap-1'>
      <p className='text-xl font-semibold'>{title}</p>
      <p className='text-sm text-[#EF4444]'>{sub_text}</p>
    </div>
  )
}
function Analysis_result() {
  const { id } = useParams()
  const [reasons, setReasons] = useState([])
  
  const { loading, error, result } = useGetInternship(id)
  const { isFormOpen } = useContext(FormContext)
  const [internship_red_flags, setInternship_red_flags] = useState([])
  const [internshipResult, setInternshipResult] = useState("")
  const [color, setColor] = useState("")
  const setResult = (amount) => {
    if (amount >= 70) {
      setInternshipResult("Scam")
      setColor("#EF4444")
    } else if (amount >= 40) {
      setInternshipResult("Suspicious")
      setColor("#F48120")
    }
    else {
      setInternshipResult("Safe")
      setColor("#00C853")
    }
  }

  const setRedFlags = (result) => {
    if (internship_red_flags.length > 0) {
      setInternship_red_flags([])
    }
    if (result && result.company_website == false) {
      setInternship_red_flags(prev => [...prev, { "Company Website": "Not found" }])
    }
    if (result && result.isInterview == false) {
      setInternship_red_flags(prev => [...prev, { "Interview": "Not found" }])
    }
    if (result && result.isRegistrationFee == true) {
      setInternship_red_flags(prev => [...prev, { "Registration Fee": "Found" }])
    }

  }
  const converToArr = (data) => {
    if (!data) return []
    const res = data.split(".,")
    return res
  }
  useEffect(() => {
    if (!result) return
    setRedFlags(result)
    setResult(result.score)
    setReasons(converToArr(result.reason))
  }, [result])

  


  if (loading) {
    return (
      <div className='w-full text-[#b9d6f2] flex justify-center  min-h-screen gap-4'>
        <div className='w-full p-5  lg:w-3/4'>
          <div className='w-full h-[50vh] flex justify-center items-center'>
            <span className="loader"></span>
           
          </div>
        </div>
      </div>
    )
  }
  {
    if (!loading) return (

      <div className={` text-[#F5F5F5] pt-20 ${isFormOpen ? "blur-sm" : ""}`}>

        {/* Section 1 */}
        <div className='grid grid-cols-1 lg:grid-cols-2 justify-self-center justify-items-center gap-10 md:gap-20'>

          {/* Section 1 A : Internship result and overview */}
          <div className='w-75 h-100 sm:w-87.5  md:w-125 md:h-125 p-3 rounded-2xl text-[#F5F5F5] shadow-2xl flex flex-wrap justify-center  bg-linear-to-br from-[#050816] via-[#080c1966] to-[#0b1224b3]'>
            <div className='bg-[#B0B0B0] h-8 text-sm md:h-10 md:text-lg text-center rounded-xl p-2 text-[#121212] opacity-85 m-2 '>
              INTERNSHIP SAFETY RESULT
            </div>
            {/* Add internship title or company name */}
            <div className='w-full flex flex-wrap justify-around items-center'>
              <h1 className='w-full text-3xl md:text-5xl font-bold px-3'>Is Internship Safe</h1>
              {/* Customize color according to result */}
              <div className='w-full grid grid-cols-1 md:flex lg:flex justify-around  p-5'>

                <div className='p-2 w-30 text-center h-fit  rounded-xl' style={{ backgroundColor: `${color}` }}>
                  {internshipResult}
                </div>
                <div className='text-lg w-fit pt-2 md:p-0 md:text-xl text-left  font-semibold'>
                  {/* replace with trust score */}
                  Internshield trust score : {result && 100 - result.score}
                </div>
              </div>
            </div>
            {/* Add bound */}
            <div className='w-full p-4 text-xl line-clamp-2 overflow-hidden'>
              {
                (result && result.reason) ? result.reason : <p>The internship is legitimate
                  <span className="font-bold p-1 text-[#EF4444]">No readflags found</span>. You can apply for the internship with confidence!!
                </p>
              }
            </div>

            {/* In future report scam button */}
          </div>

          {/* Section 1 B: Scam meter */}
          {/* Change the name to scam meter */}
          <Trust_meter amount={result && result.score} flag_result={internshipResult} stroke_color={color} />
        </div>

        {/* Section 2 : Internships red flags */}
        <div className='w-full mt-7 md:mt-20 p-10  bg-[#08101f85]'>
          {/*add internship title */}
          <h2 className='text-2xl font-bold  px-5 text-center'>Is internship  legitimate?</h2>
          {
            internship_red_flags.length == 0 && <p className='text-xl font-semibold text-center w-full p-5 text-[#EF4444]'>No red flags detected</p>
          }
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 p-2 md:p-4 justify-items-center' >
            {
              internship_red_flags.length > 0 && internship_red_flags.map((item, index) => (
                <Result_analysis_box key={index} title={Object.keys(item)[0]} sub_text={Object.values(item)[0]} />

              ))
            }
          </div>





        </div>

        {/* Section 3 : Reason for intership being scammy */}
        <div className='w-full flex flex-wrap justify-center items-center'>
          <div className='w-full shadow-lg  p-10 bg-[#0d162ab7]'>
            <h2 className='w-full text-2xl font-bold text-center'>Score Breakdown</h2>
            {
              reasons.length == 0 &&
              <div>

                <p className='text-2xl font-semibold text-center  w-full pt-5'>No scam detected</p>
                <p className='text-xl text-center pt-2 text-[#00C853]'>You can apply with confidence</p>
              </div>
            }

            <div className='w-full pt-10'>
              {
                reasons.length > 0 &&
                reasons.map((item, index) => (
                  <div key={index} className='flex gap-3 justify-start items-center'>

                    <div className='w-3 h-3 rounded-full bg-[#EF4444]'></div>
                    <div className='text-lg pl-2 text-left md:text-xl font-semibold'>
                      {item}
                    </div>
                  </div>
                ))
              }
            </div>
          </div>

        </div>

        {/* Section 4 : How it works */}
        <div>
          <Flags_we_detect />
        </div>


        {/* Company analysis you can add */}
      </div>
    )
  }
}

export default Analysis_result
