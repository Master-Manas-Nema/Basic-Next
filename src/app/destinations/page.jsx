'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function page() {
    const dusty = ['Paris', 'NYC', 'Tokyo']
    const routie = useRouter()
  return (
    <div>

        <div className='w-full h-screen justify-center items-center flex gap-5 flex-col text-4xl'>
            <h1>WELCOME TO YOUR DESTINATIONS</h1>
            {
                dusty.map((d, index)=> (

                    <div key={index}
                    onClick={()=> routie.push(`/destinations/${d}`)}
                    
                    className='w-40 h-30 rounded bg-amber-500 flex justify-center items-center hover:opacity-[0.5] ' > {d} </div>

                ))
            }

            {/* <button onClick={()=>routie.push("/contact")} className='p-5 bg-green-500' >Click me</button> */}

        </div>



    </div>
  )
}

export default page