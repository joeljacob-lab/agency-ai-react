import React from 'react'
import assets from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col w-full items-center sm:px-12 lg:px-24 xl:px-40 text-center gap-6
    px-4 py-20 text-gray-700 overflow-hidden dark:text-white'>
        <div className='inline-flex items-center gap-2 p-1.5 border border-gray-300 rounded-full pr-4' >
            <img src={assets.group_profile} className='w-20' />
            <p className='text-xs font-medium' >Trusted by 10k+ people</p>
        </div>

        <h1 className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px]
        max-w-5xl' >
            Turning imagination into <span className='bg-gradient-to-r from-[#5044E5] to-[#4d8cea]
        bg-clip-text text-transparent' >digital</span> impact.</h1>

        <p className='text-sm sm:text-lg font-medium text-gray-500 
        dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3' >Creating meaninful connections and turning big ideas into interactive 
            digital experiences</p>

        <div className='relative'>
          <img src={assets.hero_img} className='w-full max-w-6xl' />
          <img src={assets.bgImage1} className='absolute -top-40 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:hidden '  />
        </div>    
      
    </div>
  )
}

export default Hero
