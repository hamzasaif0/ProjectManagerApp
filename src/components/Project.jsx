import React, { useRef } from 'react';
import { Input } from './Input';
import { Button } from './Button';
import { Alert } from './Alert';
export const Project = ({setprojectstate}) => {
  const title = useRef();
  const desc = useRef();
  const date = useRef();
  const alertref = useRef();

  const handleSubmit = (e) => {
    e.preventDefault(); // Stop page reload
    console.log(title.current.value);
    console.log(desc.current.value);
    console.log(date.current.value);
    if(title.current.value.trim()==="" || desc.current.value.trim()==="" || date.current.value.trim()===""){
        console.log(alertref.current); 
             alertref.current.open();
             return; 
    }
    const newdata  = {
        id:Date.now(),
        title:title.current.value,
        desc : desc.current.value,
        date:date.current.value
        , tasks:[]
    }
 setprojectstate(prev => ({
    ...prev,
    currentstate: true, // go back to NoProject view
    projects: [...prev.projects, newdata ],
    selecteditem:newdata
  }));

  };

  return (
    <>
    <Alert ref={alertref} />
    <div className="w-[35rem] mt-16">
      <form onSubmit={handleSubmit}>
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button type="button" className="text-stone-800 hover:text-stone-950">
              Cancel
            </button>
          </li>
          <li>
           <button type="submit" className='px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950'>Save</button>
          </li>
        </menu>

        <Input label="Title" ref={title}  />
        <Input label="Description" istextarea={true} ref={desc}  />
        <Input label="Due Date" type="date" ref={date}  />
      </form>
    </div>
    </>
  );
};
