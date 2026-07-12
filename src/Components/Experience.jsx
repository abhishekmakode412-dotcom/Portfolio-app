import React from 'react'
import { FaGoogle } from "react-icons/fa";
import { IoLogoHtml5 } from "react-icons/io5";
const Experience = () => {
  return (
    <div id='Experience' className=' w-full flex flex-col bg-blue-400  md:flex-row md:h-screen h-full '>
          <div className='flex flex-col overflow-hidden flex-wrap md:w-1/2 pt-10 md:h-screen'>
            <h1 className='p-10 text-xl md:text-3xl font-bold' >Experience</h1>
           
             <div className='flex flex-wrap items-center justify-center w-full   gap-10 '>
                  
             <span className='flex flex-col items-center'>
                  <IoLogoHtml5 size={90} className='md:text-[90px] ' />
                  <h1 className='text-xl md:text-3xl font-bold'>HTML</h1>
              </span>
               <span className='flex flex-col items-center'>
                  <IoLogoHtml5 size={90} className='md:text-[90px] ' />
                  <h1 className='text-xl md:text-3xl font-bold'>HTML</h1>
               </span>  
               <span className='flex flex-col items-center'>
                      <IoLogoHtml5 size={90} className='md:text-[90px] ' />
                       <h1 className='text-xl md:text-3xl font-bold'>HTML</h1>
                 </span>
                  <span className='flex flex-col items-center'>
                      <IoLogoHtml5 size={90} className='md:text-[90px] ' />
                       <h1 className='text-xl md:text-3xl font-bold'>HTML</h1>
                  </span>    
                  <span className='flex flex-col items-center'>
                      <IoLogoHtml5 size={90} className='md:text-[90px] ' />
                       <h1 className='text-xl md:text-3xl font-bold'>HTML</h1>
                  </span>  
             </div>
          </div>
          <div className='flex flex-col p-5 w-full pt-15 '>
            <div className='flex flex-col  w-full  p-5 justify-center gap-10 items-center'>
                <div className=' flex bg-red-300 w-full items-center justify-center'>
                  <span className='flex gap-4 '>
                   <FaGoogle  size={90}/>
                   <h1 className='text-xl md:text-3xl'>software engineer 
                    <p className='text-[15px]'>sept 2023-prompt</p>
                    <h2 className='text-[20px]'>1. work at software developer</h2>
                    <h2 className='text-[20px]'>2. senier sde developer</h2>
                   </h1>
                   </span>
                </div>
              <div className='flex bg-red-300 w-full items-center justify-center'>
                 <span className='flex gap-4 '>
                   <FaGoogle  size={90} />
                   <h1 className='text-xl md:text-3xl'>software engineer 
                    <p className='text-[15px]'>sept 2023-prompt</p>
                    <h2 className='text-[20px]'>1. work at software developer</h2>
                    <h2 className='text-[20px]'>2. senier sde developer</h2>
                   </h1>
                   
              </span>
              </div>
               <div className='flex bg-red-300 w-full items-center justify-center'>
                <span className='flex gap-4 '>
                   <FaGoogle  size={90}/>
                   <h1 className='text-xl md:text-3xl'>software engineer 
                    <p className='text-[15px]'>sept 2023-prompt</p>
                    <h2 className='text-[20px]'>1. work at software developer</h2>
                    <h2 className='text-[20px]'>2. senier sde developer</h2>
                   </h1>
                   
              </span>
               </div>

            </div>
          </div>
     
    </div>
  )
}

export default Experience