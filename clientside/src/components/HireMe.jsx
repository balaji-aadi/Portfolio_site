import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const HireMe = ({ className = "" }) => {
    return (
        <>
            {/* DESKTOP: Fixed Bottom Corners */}
            <div className='hidden lg:flex fixed left-10 bottom-10 z-40 items-center justify-center'>
                <div className="w-36 h-36 flex items-center justify-center relative">
                    <img src="/rotatebg.png" alt="" className='fill-black animate-spin-slow w-full' />
                    <Link 
                      to={'mailto:balajiaadi2000@gmail.com'} 
                      className='flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-black rounded-full text-white 
                      shadow-md border border-solid border-black w-16 h-16 text-sm hover:bg-white hover:text-black font-bold outline-none focus:outline-none transition-colors'
                    >
                      Hire Me
                    </Link>
                </div>
            </div >

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="hidden lg:block fixed right-12 bottom-12 z-40 w-16 animate-bulb-glow"
            >
                <img src="/tubelight.png" alt="" className="w-full h-auto" />
            </motion.div>

            {/* MOBILE: Top Right Area - Only if explicitly needed by className */}
            <div className={`lg:hidden ${className}`}>
                <div className="w-24 h-24 flex items-center justify-center relative">
                    <img src="/rotatebg.png" alt="" className='fill-black animate-spin-slow w-full' />
                    <Link 
                      to={'mailto:balajiaadi2000@gmail.com'} 
                      className='flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-black rounded-full text-white 
                      shadow-md border border-solid border-black w-12 h-12 text-[10px] hover:bg-white hover:text-black font-bold outline-none focus:outline-none transition-colors'
                    >
                      Hire Me
                    </Link>
                </div>
            </div >
        </>
    )
}

export default HireMe
