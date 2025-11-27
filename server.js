const express=require('express');
const app=express();
const authRoutes=require('./routes/authRoutes');
const cors=require('cors')
app.use(cors({
    origin: 'http://localhost:5173',
    methodos:['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeders:['content-Type']
}
))
app.use(express.json())
app.use('/api',authRoutes)

app.listen(4000,()=>{
    console.log('servidor ejecutando puerto 4000')
})