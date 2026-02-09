import React, { useState } from 'react'

const 
UserCard = () => {
    let name = "risu"
    let [role,setRole]=useState("User")
    let changeRole=()=>{
      if(role=="User"){
        setRole("Admin")
      }
      else{
        setRole("User")
      }
    }

  return (
    <div style={{background: "linear-gradient(to right, #606060, #5f666c)"
,border:"2px solid",borderRadius:"10px",width:"600px",height:"300px",padding:"10px",gap:"10px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <h1>User Card</h1>
        <h2>Name:{name}</h2>
        <h2>Role:{role}</h2>
        <button onClick={changeRole} style={{padding:"4px",width:"150px",marginRight:"4px",fontSize:"20px",fontWeight:"500",backgroundColor:"#2ecc71"}}>Change Role </button>
    
    </div>
  )
}

export default UserCard