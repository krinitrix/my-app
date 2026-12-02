import { useEffect, useState } from "react"

export default function States(){
    const capitals={
        Kerala:"Thiruvananthapuram",
        TamilNadu:"Chennai",
        Karnataka:"Banglore",
        Select:""
        
    }
    const [selectedState,setSelectedState]=useState('')
    const [selectedCapital,setSelectedCapital]=useState('')
    
    useEffect(()=>{
        setSelectedCapital(capitals[selectedState])
    },[selectedState])
    return <div>
        <select onChange={(e)=>setSelectedState(e.target.value)}>
            <option value='Select'>Select</option>
            <option value='Kerala'>Kerala</option>
            <option value='TamilNadu'>Tamil Nadu</option>
            <option value='Karnataka'>Karnataka</option>

        </select>
        <h3>selected state is : {selectedState}</h3>
        <h3>selected state Capital is : {selectedCapital}</h3>
    </div>
}