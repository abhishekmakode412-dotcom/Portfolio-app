import React, { useState } from 'react'
import { IoMdMenu } from "react-icons/io";
import { ImCross } from "react-icons/im";
const Navbar = () => {
    const [menu, setopenmenu] = useState(false)
    
  return (
   <nav className=' flex overflow-hidden  flex-wrap bg-blue-500 fixed w-full z-50'>
     <header className='flex justify-between md:w-full'>
        <h1 className='flex  p-2 ml-10 text-xl md:text-3xl lg:text-5xl'>Portfolio</h1>
        
         <ul className={` 
         ${menu?"block":"hidden"} 
         flex px-2 gap-4 py-3 mr-10 md:text-2xl lg:text-4xl md:flex md:static md:w-auto w-full   md:bg-transparent  md:flex-row flex-col `}>
            <a href="#About">
               <li className='cursor-pointer transition-all  duration-500 hover:scale-120 hover:text-red-500'>about</li>
            </a>
            <a href="#Experience">
                <li className='cursor-pointer transition-all  duration-500 hover:scale-120 hover:text-red-500'>experience</li>
            </a>
            <a href="#Project">
                <li className='cursor-pointer transition-all  duration-500 hover:scale-120 hover:text-red-500'>project</li>
            </a>
            <a href="">
                <li className='cursor-pointer transition-all  duration-500 hover:scale-120 hover:text-red-500'>contacts</li>
            </a>  
         </ul>

         {menu?
          <ImCross className='md:hidden absolute transition-all duration-300 right-10 top-4'
          onClick={()=>{setopenmenu(false)}}/>
          : <IoMdMenu size={30} className='md:hidden absolute transition-all duration-300 right-10  '
             onClick={()=>{setopenmenu(true)}}/>
          }
    </header> 
   </nav>
      

  )
}

export default Navbar