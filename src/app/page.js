import Image from 'next/image'
import React from 'react'

function page() {
  return (
    <div className='w-full h-screen flex justify-end items-center flex-col gap-4 '>
      <h1 className='text-6xl'>WELCOME TO TOUR GUIDE </h1>
      <Image src={'https://plus.unsplash.com/premium_photo-1677002240252-af3f88114efc?q=80&w=1125&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'} width={700} height={200} alt='kk' />
    </div>
  )
}

export default page