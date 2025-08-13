
import { useTask } from "./contexts/TaskContext"
import Task from "./components/Task"
// format de une tache : 
/*task={
    id:""
    title: "" (string)
    isDone: false (booleen)
    priority (optional , string - haute moyenne basse ou number 1,2,3)
}*/

function App() {

  const {tasks, len, currentTaskTitle, setCurrentTaskTitle, addTask} = useTask()

  return (
    <>
    <div className="container">
      <div className="heading">
        <h1>Mes tâches à faire</h1> <span>{len}</span>
      </div>
      
      <div className="liste">
        {
          tasks.map((elt)=>{
            return <Task task={elt} key={elt.id} />
          })
        }
      </div>
      <div className="editor">
        <input type="text" name="tache" id="tache" value={currentTaskTitle} onChange={(e)=>{setCurrentTaskTitle(e.target.value)}}/>
        <div className="btn" onClick={addTask}>
          +
        </div>
      </div>
    </div>
    </>
  )
}

export default App