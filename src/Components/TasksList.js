import { useSelector } from "react-redux"
import TasksCards from "./TasksCard"
import { useState } from "react"

const TasksList =()=> {

    const Tasks = useSelector (state => state.Tasks)
    const [filterTasks , setFilterTasks] = useState('all')
    return (
        <div className="taskslist css">
           
                <div className="buttontaskslist css">
                    <button onClick={()=>setFilterTasks('all')}>ALL</button>
                    <button onClick={()=>setFilterTasks('done')}>DONE</button>
                    <button onClick={()=>setFilterTasks('not done')}>NOT DONE</button>
                </div>
            { 
                filterTasks == ('all') ?

                Tasks.map((el,i,t)=> <TasksCards el = {el}/>)

                :

                filterTasks == ('done') ?

                Tasks.filter((el,i,t) => el.done == true).map((el,i,t)=> <TasksCards el={el}/>)

                :

                Tasks.filter((el,i,t) => el.done == false).map((el,i,t)=> <TasksCards el={el}/>)
            }

        </div>
    )
}
export default TasksList
