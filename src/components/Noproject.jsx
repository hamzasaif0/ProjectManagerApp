import React from 'react'
import projectimg from '/logo.png'
import { Button } from './Button'
export const Noproject = ({startproject}) => {
  return (
    <div className='mt-24 w-2/3 text-center '>
   <img src={projectimg} alt="" className='w-16 h-16 object-contain mx-auto'/>
   <h2 className='text-xl font-bold text-stone-500 mt-4 mb-4'>No Project Selected</h2>
   <p className='mb-4 text-stone-400'>Select a project to preview</p>
   <div className='mt-[40px]'>
   <Button  onClick={startproject} text="Create Project"/>
</div>
    </div>
  )
}
