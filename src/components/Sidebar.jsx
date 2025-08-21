import React from 'react'
import { Button } from './Button'

export const Sidebar = ({startproject ,projects,setprojectstate}) => {
  // console.log("Sidebar rendering with projects:", Project);
  const handleclick = (item)=>{
         setprojectstate(prev =>({
           ...prev,
          currentstate:true,
          selecteditem : item
         
         }))
  }
  return (
    <aside className='bg-stone-900 text-stone-50  w-1/3 px-8 py-16  md:w-72 rounded-r-xl flex flex-col items-center  '>
        <h2 className='mb-8  uppercase font-bold md:text-xl text-stone-200'>Your Project</h2>
    <div>
        <button onClick={startproject} className='px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400  hover:bg-stone-600 hover:text-stone-100'>Add Project</button>
    </div>
       <div className=' flex  flex-col mt-[40px] gap-4 w-full'>

             {projects.projects?.map((item) => (
       
            <Button onClick={()=>handleclick(item)} key={item.id} text={item.title} />
         
        ))}
        </div>
  
    </aside>
  )
}
