import React, {  useState } from 'react'
import axios from axios;


const frontend = () => {
   const [password,setpassword]=useState('');
   const [strength,setstrength]=useState('');

   const handlecheck=async()=>{
    const res=await axios.post('http://localhost:5000/check', {password});
    setstrength(res.data.strength)
   }

   const getColor =()=>{
    if (strength ==="weak") return "red"
    if (strength === "moderate") return "blue"
    if (strength === "strong") return "green"
   }



  return (
    <>
    <div>
<div>
    <h1>PASSWORD STRENGTH CHECKER</h1>
</div>

<input type="password" placeholder='enter password' value={password} onChange={(e)=> setpassword
    (e.target.value)
}> 
</input>
<button onClick={handlecheck}>CHECK</button>

 {strength && (
        <h3 style={{ color: getColor(), marginTop: "20px" }}>
          Strength: {strength}
        </h3>
      )}
    
    </div>
    </>
  )
}

export default frontend