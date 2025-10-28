import React from 'react'

export default function Footer() {
  return (
    <div className='bg-black px-5 lg:px-28 py-3 lg:py-6 flex items-center justify-between mt-16'>
      <img className='invert h-5 lg:h-9' src="public\assets\name\favicon.png" alt="" />

      <div className='text-white lg:font-semibold lg:text-sm font-normal text-[10px] text-right lg:space-y-3'>
        <p>@ 2025 Personal Portfolio</p>
        <p className="flex items-center gap-2">
          Made by –
          <img
            src="public\assets\name\name-white.png"
            alt="Sayan Paul"
            className="h-6 inline-block"
          />
        </p>

      </div>
    </div>
  )
}
