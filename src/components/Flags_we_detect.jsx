import React from 'react'
import warningImg from "/report_logo.png"
const Snapshot_box = ({title,desc}) => {
    
    return (
        
        <div className='bg-[#111C30] w-75  h-32.5 p-5 rounded-2xl flex justify-center items-center gap-3'>
            <img src={warningImg} alt="warningImg" className='w-5 h-5 object-contain' />
            <div>
                <h1 className='text-xl font-bold'>{title}</h1>
                <p className='text-sm'>{desc}</p>
            </div>
        </div>
    )
}
const Flags_we_detect = () => {
    const redFlags = [
        {
            title: "Payment Request",
            desc : "Registration Fees, training Fees, Security Deposits"
        },
        {
            title: "Fake Mail Domains",
            desc : "Gmail, Yahoo recruiters instead of official company domains"
        },
        {
            title: "Urgency Tactics",
            desc : "\"Act Now\", \"Expires Today\", \"Limited Seats\""
        },
        {
            title: "Unrealistic Stipend",
            desc : "Too good to be true compensation for simple work"
        },
        {
            title: "No Interview",
            desc : "Instant hiring without any assessment"
        },
        {
            title: "Missing Company Details",
            desc : "No Compnay Website, Missing Address"
        },
    ]
  return (
    <div className='w-full bg-linear-to-b from-[#08101F] via-[#0D162A] to-[#111C30] p-10 flex flex-wrap justify-center items-center rounded-xl'>
        <h1 className='w-full text-2xl md:text-5xl text-center font-bold'>Red Flags We Detect</h1>
        <p className='text-lg md:text-xl lg:text-2xl pt-3 text-center'>We identify these common scam patterns</p>
        <div className='px-10 pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-5 '>
            {
                redFlags.map((item,index) => (
                    <div key={index}>
                        <Snapshot_box {...item} />
                    </div>
                ))
            }
        </div>
      
    </div>
  )
}

export default Flags_we_detect
