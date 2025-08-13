import { useTask } from "../contexts/TaskContext"


export default function Task({task}) {

 
const {handleToggleDone, removeTask} = useTask()

  return (
    <div className='task-item'>
        <div className="left">
             <input type="checkbox" name="" id="" checked={task.isDone} onChange={()=>{handleToggleDone(task.id)}}/><h4>{task.title}</h4>
        </div>
       <div className="picto-poubelle" onClick={()=>{removeTask(task.id)}}></div>
    </div>
  )
}
