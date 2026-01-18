"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
const page = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")
     const generate =()=>{
      const myHeaders = new Headers();
myHeaders.append("Content-Type", "text/plain");

const raw = JSON.stringify({
  "url":url,
  "shorturl":shorturl
})

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.json())
  .then((result) => {console.log(result)
    setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
    alert(result.message)
    seturl("")
    setshorturl("")
  })
  .catch((error) => console.error(error));
     }


  return (
    <div className='mx-auto max-w-lg bg-purple-100 my-16 p-8 rounded-lg' >
      <h1 className='font-bold text-lg'>Generate your Short Urls </h1>
      <div className='flex flex-col gap-y-4'>
        <input className='p-4 focus:outline-purple-500  bg-purple-50'
         type="text" value={url}
        name="" id="" placeholder='Enter your url' onChange={(e)=>{seturl(e.target.value)}} />
        <input className='p-4 focus:outline-purple-500  bg-purple-50'  value={shorturl}
        type="text" name="" id="" placeholder='Enter your prefered short url text'  onChange={(e)=>{setshorturl(e.target.value)}} />
        <button  onClick={()=>generate()} className=' text-white font-bold bg-purple-500 p-3 shadow-lg rounded-lg py-1' >Generate </button>
      </div>
      {{generated} && <>  <span className='font-bold text-lg'>Your Link</span><code> <Link   target="_blank"  href={generated}>
        {generated}</Link></code></>}
    </div>
  )
}

export default page
