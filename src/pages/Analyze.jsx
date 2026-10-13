import React, { useState,useEffect, useContext } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import "../App.css"

import { Analyze_with_input, Analyze_with_url } from '../components'
import useAnalyze from '../hooks/useAnalyze'

import { FormContext } from '../context/FormContext'

function Analyze() {
    const [inputActive, setInputActive] = useState(true)
    const analyzeHook = useAnalyze()
    const {isFormOpen} = useContext(FormContext)
    const {loading,result,error} = analyzeHook
   const [loadingText,setLoadingText] = useState("Analyzing the internship...")
    const navigate = useNavigate()
    useEffect(() => {
    console.log(error)
      if (result)
        navigate(`analysis-result/${result.id}`)
      if(error){
        toast.error("Error occurred while analyzing the input. Please try again.")
      }
    }, [result, navigate,error])
  
 useEffect(() => {
  if(!loading) return;
    let seconds = 0;
    const timer = setInterval(() => {
      seconds++;
      setLoadingText("Analyzing the internship...");
      if (seconds <= 10) {
        setLoadingText("Getting Warmed Up...");
      } else if (seconds <= 20) {
        setLoadingText("Processing the Details...");
      } else if (seconds <= 30) {
        setLoadingText("Using the AI model for further analysis...");
      } else if (seconds <= 40) {
        setLoadingText("Finalising the analysis...");
      } else if (seconds <= 50) {
        setLoadingText("Almost done...");
      }

      if (seconds === 50) {
        clearInterval(timer);
      }
    }, 1000);

    // Cleanup when component unmounts
    return () => clearInterval(timer);
  }, [loading]);
    if(loading){
        return(
            <div className='w-full text-[#b9d6f2] flex justify-center  min-h-screen gap-4'>
                <div className='w-full p-5 flex justify-center items-center'>
                    <div className='w-full h-[50vh]'>
                     <span class="loader"></span>
                      <p className='w-full text-xl md:text-2xl font-semibold text-center pt-5'>{loadingText}</p>
                    </div>
                </div>
            </div>
        )
    }
   
    return (
        <div className={`text-[#F5F5F5] flex justify-center items-center min-h-screen p-5 md:p-20 ${isFormOpen ? "blur-sm" : ""}`}>
            <div className='w-11/12 min-h-screen rounded-2xl shadow-xl   '>


                {/* buttons to navigate to options */}
                <div className='w-1/2 h-fit md:w-2/3 lg:w-1/2 grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 justify-items-center gap-4 mt-15 justify-self-center'>
                    <button className={`w-52 h-15 md:h-30 lg:h-35 px-5 py-4 lg:py-12 sm:py-4 md:py-8 shadow-2xl rounded-2xl text-xl text-center ${inputActive ? 'bg-linear-to-br from-[#0B1224] via-[#E2B460] to-[#C9902E] text-[#0B1224] hover:shadow-[rgba(226,180,96,.35)]' : 'bg-[#ffffff0d] border-[#ffffff1f] hover:bg-[rgba(255,255,255,.08)] backdrop-blur-[10px]'}`} onClick={() => setInputActive(true)}>
                        Analyze with Input
                    </button>
                    <button className={`w-50 h-15 md:h-30 lg:h-35 px-5 py-4 lg:py-12 sm:py-4 md:py-8 shadow-2xl rounded-2xl text-xl ${!inputActive ? 'bg-linear-to-br from-[#0B1224] via-[#E2B460] to-[#C9902E] text-[#0B1224] hover:shadow-[rgba(226,180,96,.35)]' : 'bg-[#ffffff0d] border-[#ffffff1f] hover:bg-[rgba(255,255,255,.08)] backdrop-blur-[10px]'}`} onClick={() => setInputActive(false)}>
                        Analyze with URL
                    </button>
                </div>

                <div className='mt-10 w-full'>
                    {
                        inputActive ? <Analyze_with_input {...analyzeHook} /> : <Analyze_with_url {...analyzeHook} variant="analysis_page" />
                    }
                </div>
            </div>


        </div>
    )
}

export default Analyze
