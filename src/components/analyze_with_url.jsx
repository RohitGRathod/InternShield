import React, { useState,useEffect } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import useAnalyze from '../hooks/useAnalyze'

import "../App.css"

function Analyze_with_url({ variant,loading,error,result,analyze_by_url }) {
  const [url, setUrl] = useState({
    url:""
  })
  const navigate = useNavigate()
  

  const handleSubmit = async (e) => {
    e.preventDefault()
    try{
      await analyze_by_url(url)
      
      // if(error){
      //   toast.error("Error occurred while analyzing the URL. Please try again.")
      // }
    }catch(err){
      console.error(err)
      // toast.error("Error occurred while analyzing the URL. Please try again.")
      console.error("At analyze_with_url.jsx: Error occurred while analyzing the URL:", error)
    }
    
    
     
    
  }
  
    
  return (
    <div className='w-full text-[#b9d6f2] flex  justify-center gap-4'>
      

      <form action="" onSubmit={handleSubmit} className={`w-full p-5  ${variant === "analysis_page" ? "w-full lg:w-3/4" : "lg:w-1/2 sm:w-full md:w-full"}`}>

        {/* Internship url */}
        <div className='w-full mt-4 flex gap-1 bg-[#0C1220A6] p-3 rounded-2xl border border-[#343232a2] '>
          <input type="url" id='url' name='InternshipUrl' placeholder='Enter Internship url' onChange={(e) => (setUrl({["url"]:e.target.value}))} className='w-[90%]  p-2 sm:p-3 md:p-4 lg:p-5 focus:outline-0  rounded' required />

          {/* Submit button */}
          <div className=' flex justify-center items-center '>
            <button type='submit' className='text-sm md:text-lg h-fit px-4 md:px-5 py-3 font-bold  rounded-xl border border-[#ffffff1f] bg-[#9b27ef] hover:bg-[#9c27efbc]'>Analyze</button>
          </div>
          
        </div>
      </form>
    </div>
  )
}

export default Analyze_with_url
