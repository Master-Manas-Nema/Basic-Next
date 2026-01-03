'use client'

import parisImg from "@/assets/c2.jpg"
import nycimg from "@/assets/NYC.webp"
import tokyoimg from "@/assets/tokyo.avif"
import Image from "next/image"

import { useParams } from 'next/navigation'
import React from 'react'

function page() {
    const {city} = useParams();
  return (
    <div>
        <h1>{city} is a beautiful city</h1>

        {
          city === "NYC" && <Image src={nycimg} width={400} height={400} alt="nycimgg" />
        }
         {
          city === "Tokyo" && <Image src={tokyoimg} width={400} height={400} alt="tokyoimgg" />
        }
         {
          city === "Paris" && <Image src={parisImg} width={400} height={400} alt="parisimgg" />
        }


        





    </div>
  )
}

export default page