'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'

function Navbar() {

    const pathy = usePathname()
    const routie = useRouter()
  return (
    <div>

        <div className='w-full h-20 absolute bg-blue-300 flex items-center justify-around text-4xl' >
            <div className='flex items-center'>
                <img className='w-20' src="/icons8-earth-96.png" alt="Earth" />
                <h1>Hellooo</h1>
            </div>

            <div className='flex '>
                <ul className='flex gap-10'>
                    <Link className={pathy === '/' ? "text-red-700" : ""} href={'/'}><li>Home</li></Link>
                    <Link className={pathy === '/destinations' ? "text-red-700" : ""} href={'/destinations'}><li>Destinations</li></Link>
                    <Link className={pathy === '/contact' ? "text-red-700" : ""} href={'/contact'}><li>Contact</li></Link>

                </ul>

            </div>

            <button className='p-4 rounded-4xl bg-red-400' onClick={()=> routie.back()} >BACK</button>

        </div>



    </div>
  )
}

export default Navbar