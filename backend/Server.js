const express=require("express")
const cors =require("cors")
const app=express();

app.use(cors())
app.use(express.json());


function checkpasswordstrength(password) {
let strength =0;

if(password.length >=8) strength++;

if (/[A-Z]/.test(password)) strength++;

if (/[a-z]/.test(password))  strength++;

if (/[0-9]/.test(password))  strength++;

if (/[^A-Za-z0-9]/.test(password))  strength++;


 if (strength <= 2) return "weak";
  if (strength <= 4) return "moderate";
  return "strong";



}


app.post("/check", (req,res)=>{
    const {password}=req.body;
    if (!password)
         return res.status(400).json({error:"please put password"});
        const strength=checkpasswordstrength(password);
        res.json({strength});

})

app.listen(5000, ()=>{
    console.log("server is connected")
})
