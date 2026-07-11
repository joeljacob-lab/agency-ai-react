import Navbar from "./components/Navbar";
import { useEffect,useState } from "react";
import React from 'react'
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";


const App = () => {

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
   
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme',theme)
  }, [theme]);


  return (
    <div className="dark:bg-black min-h-screen relative">
      <Navbar theme={theme} setTheme={setTheme}/>
      <Hero/>
      <TrustedBy/>
      <Services/>
    </div>

  )
}

export default App
