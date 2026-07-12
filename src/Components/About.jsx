import React from 'react'
import { MdOutlineArrowCircleRight } from "react-icons/md"
const About = () => {
  return (
    <div id='About' className='bg-blue-400 justify-between md:h-screen h-full w-full'>
          <div className='flex md:flex-row flex-col'>
                  <div className='flex w-full md:w-1/2   p-10'>
                     <h1 className='text-xl md:text-3xl font-bold'>About</h1>
                     <div className='flex items-center justify-center'>
                      <img className='h-[250px] md:h-full' src="https://static.vecteezy.com/system/resources/previews/054/341/677/non_2x/3d-icon-avatar-boy-is-reading-a-book-student-school-concept-of-education-learning-png.png" alt="" />
                     </div>
                  </div>

                  <div  id='about' className='flex overflow-x-auto  w-full md:w-1/2 md:flex-col p-10 '>
                      <div className='flex p-10 items-center gap-5 '>
                        <MdOutlineArrowCircleRight size={50} className='text-white md:text3xl'/>
                       <div className='flex flex-col'>
                        <h1 className='text-white font-bold md:text-4xl text-xl'>Frontend Devloper</h1>
                         <p className=' text-[12px] md:text-xl'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae, vel? Dolorem provident vel consequatur excepturi reprehenderit? Nulla labore eveniet error!</p></div>
                      </div>

                      <div className='flex p-10 items-center  '>
                        <MdOutlineArrowCircleRight size={50} className='text-white md:text3xl'/>
                       <div className='flex flex-col'>
                        <h1 className='text-white font-bold md:text-4xl text-xl'>Database Devloper</h1>
                         <p className=' text-[12px] md:text-xl'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae, vel? Dolorem provident vel consequatur excepturi reprehenderit? Nulla labore eveniet error!</p></div>
                      </div>

                       <div className='flex p-10 items-center gap-5 '>
                        <MdOutlineArrowCircleRight size={50} className='text-white md:text3xl'/>
                       <div className='flex flex-col'>
                        <h1 className='text-white font-bold md:text-4xl text-xl'>Backend  Devloper</h1>
                         <p className=' text-[12px] md:text-xl'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vitae, vel? Dolorem provident vel consequatur excepturi reprehenderit? Nulla labore eveniet error!</p></div>
                      </div>
                      
                  </div>
          </div>
    </div>
  )
}

export default About