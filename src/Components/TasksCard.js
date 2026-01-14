import { useDispatch } from "react-redux"
import { HandleDelet, HandleDone } from "../Redux/Action"

const TasksCards =({el})=> {
    const dispatch =useDispatch()
    return (
        <div className="taskscard css">
            <h2 className={el.done && "chateb"} >{el.Title}</h2>
            <button className="donbutton css" onClick={()=>dispatch(HandleDone(el.id))}>Done</button>
            <button className="deletebutton css" onClick={()=> dispatch(HandleDelet(el.id))}>Delete</button>

        </div>
    )
}
export default TasksCards
