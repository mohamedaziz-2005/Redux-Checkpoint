import { ADDTASKS, ADDTasks, HANDLEDELET, HANDLEDONE } from "./ActionType"

const intialState = {
    Tasks : [{Title : "Work at Home" , done : false , id : Math.random()},
        {Title : "go to Gym" , done : false , id : Math.random()},
        {Title : "go to jahannem " , done : false , id : Math.random()}]

}
const Reducer =(state = intialState  , action)=> {
    switch (action.type) {
        // case ADDTASKS : return {...state , Tasks :[...state.Tasks , {title : action.payload, done : false, id : Math.random()} ]}


case ADDTASKS : return {...state , Tasks :[...state.Tasks , {Title : action.payload, done : false, id : Math.random()} ]}
case HANDLEDONE : return {...state , Tasks : state.Tasks.map((el,i,t)=> el.id == action.payload ? {...el, done : !el.done} : el )}
case HANDLEDELET : return {...state , Tasks : state.Tasks.filter((el,i,t)=> el.id != action.payload) }

        default : return state
    }
}
export default Reducer


