import React, {createContext} from 'react'
const Context = createContext();
const ContextProvider=({children})=>{
    const data="hello";
    return(
        <Context.Provider value={data}>
            {children}
        </Context.Provider>
    )
}
export default NameContext