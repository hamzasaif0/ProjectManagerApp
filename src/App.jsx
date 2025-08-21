import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Sidebar } from './components/Sidebar'
import { Project } from './components/Project.jsx'
import { Noproject } from './components/Noproject.jsx'
import { SelectedProject } from './components/SelectedProject.jsx'


function App() {
const [projectstate , setprojectstate] = useState({
  currentstate:undefined,
  projects :[],
  selecteditem:null,
 
})
// useEffect(()=>{
// console.log(projectstate.projects);

// },[projectstate])
const handleadd  = ()=>{
  setprojectstate(e =>{
    return{
      ...e , 
      currentstate:null
    }
  })
}
const handledelete = ()=>{
setprojectstate(prev =>({
  ...prev ,
  currentstate:undefined,
  projects: prev.projects.filter((item => item.id !== prev.selecteditem.id)),
  selecteditem:null
}))

}
  return (
    <main className='h-screen my-8 flex gap-8'>
 <Sidebar startproject={handleadd} projects={projectstate} setprojectstate={setprojectstate}/>
{ projectstate.currentstate === null && <Project setprojectstate={setprojectstate}/>}
{ projectstate.currentstate === undefined && <Noproject startproject = {handleadd}/>}
{projectstate.currentstate &&  <SelectedProject 
handledelete={handledelete} projects={projectstate}title={projectstate.selecteditem.title}
setprojects={setprojectstate} desc={projectstate.selecteditem.desc} date={projectstate.selecteditem.date}/>}


    </main>
  )
}

export default App
