import React, { useState } from 'react'
import { Task } from './Task.jsx'

export const SelectedProject = ({ handledelete, title , date , desc , projects ,setprojects}) => {

  return (
    <div className='w-[35rem] mt-16'>

    <header className='pb-4 mb-4 border-b-2 border-stone-300'>
        <div className=' flex items-center justify-between'>
        <h1 className='text-3xl font-bold text-stone-600 mb-2'> {title} </h1>
        <button onClick={handledelete} className='text-stone-600 hover:text-stone-900'>Delete</button>
</div>
<p className='mb-4 text-stone-400'>{date}</p>
<p className='text-stone-600 whitespace-pre-wrap'>{desc}</p>
    </header>
 <Task projectsitem={projects.selecteditem} projects = {projects.projects} setprojects={setprojects} ></Task>

    </div>
  )
}
