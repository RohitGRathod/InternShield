import React from 'react'
import tick from "/check.png"

function Steps_column({ index, heading, subText }) {
    return (
    <div className='px-5 w-full h-60 md:h-45 lg:h-35 flex justify-center items-center bg-[#111C30] border border-[#ffffff0f] hover:-translate-y-1 ease-in-out rounded-2xl shadow-lg '>

        <div className='w-full flex justify-around items-center'>
            <span className='w-15 h-15 rounded-2xl text-2xl flex justify-center items-center font-bold bg-linear-to-r from-purple-600 to-blue-500'>{index}</span>
            <div className='w-full pl-4'>
                <h2 className='text-lg md:text-2xl font-bold'>{heading}</h2>
                <p className='text-sm md:text-lg pt-1 w-full '>{subText}</p>
            </div>
            <div className='w-10 flex justify-center items-center'>
                <img src={tick} alt="" className='w-8 h-8 object-contain' />
            </div>
        </div>
    </div>
    )
}
function How_we_work() {
    const Steps = [
        {
            heading : "Enter Url or Description about the internship",
            subText : "Paste any suspicious Url of the internships or provide the description as per job portal. Our website will check for the patterns"
        },
        {
            heading : "Background Detailed analysis",
            subText : "Our website will check for the patterns that look suspicious, previous records, any suspicous demand and score interhsip according to it"
        },
        {
            heading : "Get detailed safety report",
            subText : "Receive detailed trust score and the reason behind it"
        }
    ]
    return (
        <div className=' bg-linear-to-b from-[#08101F] via-[#0C1528] to-[#101B31] p-2 md:p-10 lg:p-15 rounded-xl'>
            <div className='w-full pt-5'>
            <h1 className='w-full text-2xl md:text-5xl text-center font-bold'>How Our Scam Detector Works</h1>
            <p className='text-lg md:text-xl lg:text-2xl pt-3 text-center'>Simple, fast, and secure fraud detection in 3 easy steps</p>

            </div>
            {
                Steps.map((item,index)=>(
                    <div key={index} className='mt-6 p-2'>
                        <Steps_column index={index+1} {...item} />

                    </div>
                ))
            }
        </div>
    )
}

export default How_we_work
