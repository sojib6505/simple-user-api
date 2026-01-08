const express = require("express")
const cors = require('cors')
const app = express()
const port =  8000
const users = [
    {id:'1', name:'Kamal',email:'Kamal@gmail.com'},
    {id:'2', name:'jamal',email:'jamal@gmail.com'},
    {id:'3', name:'Tamal',email:'Tamal@gmail.com'},
]
app.use(cors())
app.use(express.json())  
app.get('/',(req,res)=> {
    res.send('My Client Server is Running')
})

app.get('/users',(req,res)=>{
    res.json(users)
})
app.post('/users',(req,res)=>{
    console.log('sent user data')
    const newUser = req.body
    newUser.id = req.body.length + 1
    users.push(newUser)
    res.send(newUser)
})
app.listen(port,()=>{
    console.log(`Listening on port${port}`)
})