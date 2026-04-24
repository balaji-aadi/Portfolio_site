import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="w-full border-t-2 border-black font-medium text-lg bg-white mt-24">
      <div className="max-w-7xl mx-auto py-8 px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center">
        <span className="text-sm md:text-base order-2 md:order-1">
          {new Date().getFullYear()} &copy; All Rights Reserved.
        </span>
        
        <div className="flex items-center justify-center text-sm md:text-base order-1 md:order-2 whitespace-nowrap">
          Build With <span className="text-rose-500 text-xl px-2">&#9825;</span> by &nbsp;
          <Link to="mailto:balajiaadi2000@gmail.com" className="underline underline-offset-4 hover:text-purple-600 transition-colors">
            balajiaadi2000@gmail.com
          </Link>
        </div>

        <Link to="/" className="underline underline-offset-4 hover:text-purple-600 transition-colors text-sm md:text-base order-3">
          Bolo Namaste
        </Link>
      </div>
    </footer>
  )
}

export default Footer
