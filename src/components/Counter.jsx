import { useState } from "react"


export default function Counter(){
    const increment=()=>{
        setValue(value+1)
    }
    const clear=()=>{
        setValue(0)
    }
    const [value,setValue]=useState(0)


    return  <div className="Container">
     <div className="row justify-content-center">
        <div className="col-12 col-sm-3 col-md-3">
                <div className="card" >
            
                    <div className="card-body">
                        <h5 className="card-title">{value}</h5>
                        <button className='btn btn-primary' onClick={increment}>increment</button>
                        <button className='btn btn-danger' onClick={clear}>clear</button>
                
                    </div>
                </div>
        </div>
    </div>  

     
        

    </div>
}
