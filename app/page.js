import React from 'react'
import Image from "next/image"
import localFont from "next/font/local";
import Link from "next/link"
const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  subsets: ["latin"],
});


const page = () => {
  return (
    <main className='bg-purple-100'>
      <section className='grid grid-cols-2 h-[50vh]'>
        <div className=' flex flex-col gap-4 items-center justify-center'>
          <p className={`text-3xl font-bold  ${poppins.className}`}>This is the best url shortner. </p>
          <p className='px-56'>We are the most straight url shortner of world. Most of the Url Shortner track the user and ask the details of the login.</p>
          <li className='list-none text-center text-white'> <Link href='/shorten' >  <button className=' bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold'>Try now</button></Link>
                        <Link href='/contact' > <button className='text-center text-white bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold'>Github</button></Link></li>

        </div>
        <div className=' flex justify-start relative'>
          <Image className='mix-blend-darken' alt='an image' src={'/vector.jpg'} fill={true} />
        </div>
      </section>
    </main>
  )
}

export default page
