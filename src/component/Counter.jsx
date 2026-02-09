import React, { useState } from 'react'

const Counter = () => {
    let [counter,setCounter]=useState(0)
    
    let incriment = ()=>{
        counter++
        console.log(counter)
        setCounter(counter)
    }
       
    let decriment = ()=>{
        if(counter>=1){
        counter--
        console.log(counter)
        setCounter(counter)
        }
       
    }
     let reset = ()=>{
        counter=0
        console.log(counter)
        setCounter(counter)
    }

  return (
    <div style={{background: "linear-gradient(to right, #ff758c, #ff7eb3)"
,border:"2px solid",borderRadius:"10px",width:"600px",height:"300px",padding:"10px",gap:"10px", marginBottom:"5px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <h1>Counter</h1>
        <p style={{fontSize:"30px"}}>{counter}</p>
        <div>
        <button onClick={incriment} style={{padding:"4px",width:"60px",marginRight:"4px",fontSize:"20px",fontWeight:"700",backgroundColor:"violet"}}>+</button>
        <button onClick={decriment} style={{padding:"4px",width:"60px",marginRight:"4px",fontSize:"20px",fontWeight:"700",backgroundColor:"red"}}>-</button>
        <button onClick={reset} style={{padding:"4px",width:"80px",marginRight:"4px",fontSize:"20px",fontWeight:"500",backgroundColor:"#2ecc71"}}>Reset</button>
    
        </div>
      </div>
  )
}

export default Counter