import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import useAnalyze from '../hooks/useAnalyze'


export default function Analyze_with_input({analyze_by_desc,loading,error,result}) {
  const [internshipInfo, setInternshipinfo] = useState({
    companyName: "",
    companyMail: "",
    stipend: 0,
    desc: "",
    isInterview: true,
    registrationFee: false
  })
  const navigate = useNavigate()
 

  const handleSubmission = async (e) => {
    e.preventDefault()
    try {
      await analyze_by_desc(internshipInfo)
      // if(error) {
      //   toast.error("Error occurred while analyzing the description. Please try again.")
      // }
      
    } catch (err) {
      console.error(err)
      // toast.error("Error occurred while analyzing the description. Please try again.")
    }
  }



  const handleChange = (e) => {
    const { name, type, value } = e.target
    let val;
    if (type === 'radio') val = value === 'Yes' ? true : false;

    setInternshipinfo({
      ...internshipInfo,
      [name]: type === 'radio' ? val : value

    })
  }

  return (
    <div className='w-full text-[#b9d6f2] flex justify-center  min-h-screen gap-4'>
      <form action="" className='w-3/4'
        onSubmit={handleSubmission}
      >
        {/* company name */}
        <div className=' flex gap-1 flex-wrap'>
          <label htmlFor="company-name">Company Name</label>
          <input type="text" id='c-name' name='companyName' placeholder='Enter company name' onChange={handleChange} className='w-full p-5 border-2 border-[#003559] focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4] rounded' required />
        </div>

        {/* company mail */}
        <div className='mt-4 flex gap-1 flex-wrap' >
          <label htmlFor="company-mail">Company Mail</label>
          <input type="email" id='c-mail' name='companyMail' placeholder='Enter company mail' onChange={handleChange} className='w-full p-5 mt-1 border-2 border-[#003559] focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4]  rounded' />
        </div>

        {/* Internship stipend */}
        <div className='mt-4 flex gap-1 flex-wrap'>
          <label htmlFor="stipend">Stipend</label>
          <input type="number" id='stipend' name='stipend' placeholder='Enter Stipend' onChange={handleChange} className='w-full p-5 mt-1 border-2 border-[#003559] focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4] rounded' />
        </div>

        {/* Internship description */}
        <div className='mt-4 flex gap-1 flex-wrap'>
          <label htmlFor="desc">Description</label>
          <textarea name="description" id="desc" name='description' onChange={handleChange} placeholder='Enter Internship description' className='w-full p-5 border-2 border-[#003559] row-auto rounded focus:outline-2  focus:outline-offset-2 focus:outline-[#0353a4] '></textarea>
        </div>

        {/* Interview available? */}
        <div className='flex items-center gap-2 mt-5'>
          <label htmlFor="interview">Interview</label>
          <input type="radio" name="isInterview" id="is-interview" onChange={handleChange} className='w-5 h-5' value="Yes" checked={internshipInfo.isInterview == true} />
          <label htmlFor='Yes'>Yes</label>
          <input type="radio" name="isInterview" onChange={handleChange} className='w-5 h-5' value="No" checked={internshipInfo.isInterview == false} />
          <label htmlFor="No">No</label>
        </div>

        {/* Registraiton fee */}
        <div className='flex items-center gap-2 mt-5'>
          <label htmlFor="reg-fee">Registration fee</label>
          <input type="radio" name="registrationFee" onChange={handleChange} id="is-reg-fee" className='w-5 h-5' value="Yes" checked={internshipInfo.registrationFee == true} />
          <label htmlFor='Yes'>Yes</label>
          <input type="radio" name="registrationFee" onChange={handleChange} className='w-5 h-5' value="No" checked={internshipInfo.registrationFee == false} />
          <label htmlFor="No">No</label>
        </div>

        {/* Submit button */}
        <div className='w-full flex justify-center items-center mt-5'>
          <button type='submit' className='h-fit px-5 py-3 font-bold  rounded-xl border border-[#ffffff1f] bg-[#9b27ef] hover:bg-[#9c27efbc]'>Analyze</button>
        </div>
        
      </form>
    </div>
  )
}
