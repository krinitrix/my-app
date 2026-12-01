import { useState } from "react"


export default function Counter(){
    const increment=()=>{
        setValue(value+1)
    }
    const clear=()=>{
        setValue(0)
    }
    const [value,setValue]=useState(0)


    return <div>
        {value}
        <button onClick={increment}>increment</button>
        <button onClick={clear}>clear</button>

        </div>
}
