import React from 'react'

function Loading_bar({ score,bg_color }) {
    
    
    return (
        <div className='w-full  rounded-xl bg-[#121212]'>
            <div style={{ width: `${score}%`,backgroundColor:`${bg_color}` }} className={`h-2 md:h-4 rounded-xl `}>

            </div>

        </div>
    )
}

export default Loading_bar
