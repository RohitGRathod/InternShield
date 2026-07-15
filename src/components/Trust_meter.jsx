import React from 'react'
import '../App.css'
import Loading_bar from "./Loading_bar"


// Declare in component in future
function Snapshot_box({ flag_title, flag_result,stroke_color }) {
    
    return (
        <div className='w-[140px] md:w-[180px] h-[80px] md:h-[100px]  rounded-xl shadow-lg bg-[#ffffff0d] border-[#ffffff1f] '>
            <p className='text-sm md:text-lg font-bold py-2 px-4 text-[#e78282e8]'>{flag_title}</p>
            
            <p className="text-sm md:text-xl font-bold px-5" style={{color:`${stroke_color}`}} >{flag_result}</p>
        </div>
    );
}
function Trust_meter({amount=0,flag_result,stroke_color}) {
    
    const fill_amount = 503 - (503 * (amount / 100))
    
    const trust_score = 100 - amount
    
    return (
        <div className='w-75 h-100 sm:w-87.5  md:w-125 md:h-125 rounded-2xl text-[#F5F5F5] shadow-2xl flex flex-wrap justify-center items-center bg-linear-to-br from-[#050816] via-[#080c1966] to-[#0b1224b3]'>
            <h2 className='w-full text-2xl md:text-3xl text-left px-8 text-[#c13434ec] font-bold '>Scam meter</h2>
            <div className='w-full grid grid-cols-1 justify-items-center md:flex justify-around items-center px-5'>

                <div className='w-3/5 md:w-[35%] h-[130px] md:h-[100px] flex justify-center items-center'>

                    <svg width="250" height="250" viewBox="0 0 250 250"  >

                        <circle
                            cx="125" cy="125" r="80"
                            stroke="#B0B0B0" strokeWidth="25"
                            fill="none"
                        />

                        <circle
                            cx="125" cy="125" r="80"
                            stroke={stroke_color} strokeWidth="25"
                            
                            fill="none"
                            strokeDasharray="503"
                            strokeDashoffset={fill_amount}
                            transform="rotate(-90 125 125)"

                        />
                        <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="30" fill="#F5F5F5">{amount}%</text>
                    </svg>
                </div>
                <div className='w-full h-20 md:h-30 p-4 bg-[#ffffff0d] border-[#ffffff1f] rounded-xl '>
                    <h2 className='text-xl font-bold  py-2 flex justify-between items-center'>
                        Trust score

                        
                        <span>{trust_score}</span>
                    </h2>
                    <Loading_bar score={trust_score} bg_color={stroke_color} />
                </div>
            </div>

            <div className='w-full p-4 grid grid-cols-2  gap-5  justify-items-center'>
                <Snapshot_box flag_title="Flag" flag_result={flag_result} stroke_color={stroke_color} />
                {/* <Snapshot_box flag_title="Internship Mode" flag_result="Remote" /> */}
               
            </div>

        </div>
    )
}

export default Trust_meter
