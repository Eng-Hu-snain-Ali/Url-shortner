import React from 'react'
import  Link  from 'next/link'
const Navbar = () => {
    return (
        <>
            <nav className='h-20 flex justify-around items-center bg-purple-700 text-white '>
            <Link href='/' > <div className="logo  font-bold text-lg">Bit-Links</div></Link>
                <ul className='flex justify-around gap-4 items-center '>


                    <Link href='/' > <li>Home</li> </Link>
                    <Link href='/about' > <li>About</li> </Link>
                    <Link href='/shorten' > <li>Shorten</li> </Link>
                    <Link href='/contact' > <li>Contact us</li> </Link>
                    <li> <Link href='/shorten' >  <button className=' bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold'>Try now</button></Link>
                        <Link href='/contact' > <button className=' bg-purple-500 p-3 shadow-lg rounded-lg py-1 font-bold'>Github</button></Link></li>
                </ul>
            </nav>

        </>


    )
}

export default Navbar
