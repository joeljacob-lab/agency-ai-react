import React from 'react'
import assets from '../assets/assets'

const ThemeBtn = ({theme,setTheme}) => {
  return (
    <div>
      <button>{ theme==="light" ? 
      (<img onClick={()=>setTheme("dark")} src={assets.moon_icon} className='size-8.5 cursor-pointer p-1.5 border border-gray-500 rounded-full'  alt="" />) : 
      (<img onClick={()=>setTheme("light")} src={assets.sun_icon} className='size-8.5 cursor-pointer p-1.5 border border-gray-500 rounded-full' alt="" />) 
      }</button>
    </div>
  )
}

export default ThemeBtn
