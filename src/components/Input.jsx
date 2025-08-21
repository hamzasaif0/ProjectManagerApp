import React from 'react'

export const Input = ({istextarea , label , ...props},ref) => {
    const Class = 'border-b-2  w-full p-1 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600'
  return (
   <p className=' flex flex-col gap-1 my-4'>
    <label className='text-sm font-bold text-stone-500'>{label}</label>
    {istextarea ? <textarea ref ={ref} className={Class} {...props}  ></textarea> : <input ref={ref} className={Class} {...props} />}
   </p>
  )
}
