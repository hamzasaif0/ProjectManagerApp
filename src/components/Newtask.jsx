import React, { useState } from 'react'

export const Newtask = ({setprojects ,projectsitem}) => {
    const [enterinput , setinput ] = useState("");
    const handleclick = ()=>{
      setprojects(prev =>({
        ...prev ,
        projects : prev.projects.map((item)=>item.id === projectsitem.id ? {...item ,tasks:[...item.tasks , enterinput] }:item) ,
          selecteditem: {
    ...projectsitem,
    tasks: [...projectsitem.tasks, enterinput]
  }
      })
    );

    }
  return (
    <div className='flex items-center my-4'>
    <input type="text" className='w-64 px-2 py-1  rounded-sm bg-stone-200' onChange={(e)=>setinput(e.target.value)}/>
<button  onClick={handleclick} className='text-stone-700 hover:text-stone-950 ml-4'>ADD</button>


    </div>
  )
}
