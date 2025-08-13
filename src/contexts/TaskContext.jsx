/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";

import uniqid from 'uniqid';

const TaskContext = createContext()

export default function TaskProvider({children}){

    const [tasks, setTasks] = useState([])
    const [currentTaskTitle, setCurrentTaskTitle] = useState("")
    const [len, setLen] = useState(tasks.length)

    useEffect(()=>{
        console.log(tasks)
        setLen(tasks.length)
    },[tasks])

    function addTask(){
        if(currentTaskTitle !=""){
        // je creer un objet tache
        let taskToAdd = {
            id: uniqid(),
            title: currentTaskTitle ,
            isDone : false
        }
        // je recrée un tableau a partir de l'etat exitant auquel je rajoute la tache que je viens de creer
        setTasks([...tasks, taskToAdd])
        setCurrentTaskTitle("")
        }
        
    }

    function handleToggleDone(id){
        setTasks(tasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
        ));
    };

    function removeTask(id){
        setTasks(tasks.filter(elt=>{return elt.id !== id}))
    }

    return (
        <TaskContext.Provider value={{tasks,currentTaskTitle, setCurrentTaskTitle,len, setLen,addTask, handleToggleDone, removeTask}}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTask(){
    return useContext(TaskContext)
}