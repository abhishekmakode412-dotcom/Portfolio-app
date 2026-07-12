import React from 'react'

const Home = () => {
  return (
    <div className=' flex  md:flex-row flex-col bg-blue-300 overflow-hidden overflow-y-auto justify-between   bg-blue-400 h-full md:h-screen pt-10  w-full '>
        <div className='flex  flex-wrap flex-col md:w-3/4 p-10  justify-center mr-10  w-full '>
          <h1 className='text-xl md:text-3xl text-gray-700'>Hello I am Abhishek</h1>
          <p className='text-[12px] md:text-3xl text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam expedita quaerat ratione nisi beatae magni adipisci, deleniti alias optio laudantium. Maxime ab eveniet necessitatibus, eum cupiditate voluptate fugiat, rem id obcaecati possimus deleniti ipsam soluta minima natus aliquid animi omnis, asperiores reprehenderit maiores eos doloremque facilis! Tempore aliquid repudiandae unde.</p>
       <button className='flex mt-5 bg-blue-500 md:w-[150px] w-[150px] items-center justify-center rounded-xl h-[50px] text-xl font-bold trasition-all duration-300 hover:bg-blue-600'>click here</button>
        </div>
        <div className='flex flex-wrap items-center justify-center w-full md:w-2/5'>
            <img className='flex pb-2 justify-center object-cover cover-fit h-[250px]' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaqoxA1H5eUk56kCpObEkoXijd0l5RoZ7R0ggvQlyLTg&s=10" alt="" />
        </div>
    </div>
  )
}

export default Home