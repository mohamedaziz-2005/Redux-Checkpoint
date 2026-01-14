import { ADDTASKS, HANDLEDELET, HANDLEDONE } from "./ActionType"

export const addTaks =(payload)=> {
    return (
        {
            type : ADDTASKS,
            payload
        }
    )
}
export const HandleDone =(payload)=> {
    return (
        {
            type : HANDLEDONE,
            payload
        }
    )
}
export const HandleDelet =(payload) => {
    return (
        {
            type : HANDLEDELET,
            payload
        }
    )
}