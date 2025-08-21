import React, { useState } from 'react'
import { Newtask } from './Newtask'

export const Task = ({projects ,projectsitem,setprojects }) => {

const handledelete = (item)=>{
console.log("clear")
  setprojects(prev=>({
  ...prev ,
  projects : prev.projects.map((p)=>p.id === projectsitem.id ? {...p,tasks:p.tasks.filter(data=>data !== item)}: p),
selecteditem :{ ...prev.selecteditem  , tasks: prev.selecteditem.tasks.filter((data)=>data!==item)}
  }))

}
  return (
    <section>
        
        
        <h2 className='text-2xl font-bold text-stone-700 mb-4'>Tasks</h2>
        
    <Newtask  setprojects={setprojects} projectsitem={projectsitem} />
{projectsitem.tasks.length === 0 && <p className='text-stone-800 mb-4'>There is no Tasks</p>}
<ul>
 { projectsitem?.tasks?.map((item,index)=>(
<li  className='flex w-[19rem] h-[40px] rounded-md bg-stone-300 items-center justify-between' key={index}>
   <p className='ml-[10px]'>{item}</p>

   <button key={index}onClick={()=>handledelete(item) } className='mr-[10px] text-stone-700 hover:text-stone-950 '>Clear</button>
</li>
   
 ))}
    </ul>        
        </section>
  )
}
