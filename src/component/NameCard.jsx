import React, { useState } from 'react'

const 
NameCard = () => {
    // let name = "risu"
    let [name,setName]=useState("risu")
    let changename=()=>{
      if(name=="risu"){
        setName("rissu pandit")
      }
      else{
        setName("risu")
      }
    }

  return (
    <div style={{background: "linear-gradient(135deg, #e0eafc, #cfdef3)",border:"2px solid",borderRadius:"10px",width:"600px",height:"300px",padding:"10px",gap:"10px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        <h1>Name Card</h1>
        <h2>{name}</h2>
        <button onClick={changename} style={{padding:"4px",width:"80px",marginRight:"4px",fontSize:"20px",fontWeight:"500",backgroundColor:"#2ecc71"}}>change</button>
    
    </div>
  )
}

export default NameCard