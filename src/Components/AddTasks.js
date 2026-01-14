import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTaks } from "../Redux/Action"

const AddTasks=()=> {
    const [Title , setTitle] = useState('')
    const dispatch = useDispatch()

    const handleAdd=()=> {
        if (Title ==''){
            alert('Attention')
        }else{
            dispatch(addTaks(Title))
            setTitle('')
        }

    }

    return (
        <div className="addtasks css">
            <input value={Title} type="text" onChange={(e)=>setTitle(e.target.value)}/>
            <button className="addtasksbutton css" onClick={handleAdd}>Add</button>
        </div>
    )
}
export default AddTasks