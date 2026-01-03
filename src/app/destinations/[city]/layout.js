import React from 'react'

function Citylayout({children, info}) {
  return (
    <div>
        <div className='flex text-4xl items-center w-full h-screen bg-green-100 justify-around ' >
        {children}
        {info}

        </div>
        
    </div>
  )
}

export default Citylayout