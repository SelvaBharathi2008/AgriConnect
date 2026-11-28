import React, {useReducer} from 'react'
const reducer=(state,action)=>{
    switch(action.type){

        case "INC":
            return {count : state.count+1};
        case "DEC":
            return {count : state.count-1};
        case "RESET":
            return {count : 0};
        default:
            return state;
    }
}
const Reducer = () => {
    const [state, dispatch] = useReducer(reducer, {count:0})
  return (
    <div>
      <h1>Count: {state.count}</h1>
      <button onClick={()=>dispatch({type:"INC"})}>Increment</button>
      <button onClick={()=>dispatch({type:"DEC"})}>Decrement</button>
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </div>
  )
}

export default Reducer