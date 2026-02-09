import React, { useState } from 'react'

const Visibility = () => {
    let [show,setShow]=useState(false)
    let message = ()=>{
     setShow(!show)
    } 
  return (
    <div style={{background: "linear-gradient(to right, #0a5f58, #ae1972)"
,border:"2px solid",borderRadius:"10px",width:"600px",height:"300px",padding:"10px",gap:"10px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <h1>Visibility Card</h1>
        <button onClick={message} style={{padding:"4px",width:"160px",marginRight:"4px",fontSize:"20px",fontWeight:"500",backgroundColor:"#2ecc71"}}>{show ? "Hide Message":"Show message"}</button>
        {show && (<p>This is message from idk</p>)}
    </div>
  )
}

export default Visibility