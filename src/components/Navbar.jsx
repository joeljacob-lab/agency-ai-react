import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeBtn from './ThemeBtn'



const Navbar = ({theme,setTheme}) => {
  const [Sidebaropen,setSidebaropen]=useState(false)
  return (
      <div className='flex justify-between items-center px-4 py-4 dark:bg-gray-900/70 sm:px-12 lg:px-24 xl:px-40 backdrop-blur-xl sticky top-0 z-50
      bg-white font-medium'>
        <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className='w-32 sm:w-40' alt="Logo"/>

        <div className={`text-gray-700 dark:text-white sm:text-sm ${!Sidebaropen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen 
        max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>

          <img src={assets.close_icon} className='w-5 absolute top-4 right-4 cursor-pointer sm:hidden' onClick={()=>setSidebaropen(false)} />

        <a onClick={()=>setSidebaropen(false)} href="#" className='sm:hover:border-b'>Home</a>
        <a onClick={()=>setSidebaropen(false)} href="#services" className='sm:hover:border-b'>Services</a>
        <a onClick={()=>setSidebaropen(false)} href="#" className='sm:hover:border-b'>Our Work</a>
        <a onClick={()=>setSidebaropen(false)} href="#" className='sm:hover:border-b'>Contact Us</a>
        </div>


        <div className='flex items-center gap-2 sm:gap-4'>

          <ThemeBtn theme={theme} setTheme={setTheme} />

          <img src={theme==='dark' ? assets.menu_icon_dark : assets.menu_icon} className='w-8 cursor-pointer sm:hidden' onClick={()=>setSidebaropen(true)} />

          <a href='$contact-us' className='text-sm max-sm:hidden flex items-center gap-2 
          bg-primary text-white py-2 px-6 rounded-full cursor-pointer hover:scale-103 transition-all' >
            Connect <img src={assets.arrow_icon} width={14} />
          </a>
        </div>
        
      </div>
  )
}

export default Navbar
