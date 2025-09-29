const express=require('express');
const cors=require('cors');
const cookieParser=require('cookie-parser');
const socketio=require('socket.io');
const http=require('http');

const authRoutes=require('./Routes/auth.js');

const app=express();
const server=http.createServer(app);
const io=new socketio.Server(server);



//to access all data in environment variable
require('dotenv').config();


//cross origin resource sharing, for sharing cookies/headers etc, because frontend is on different port
app.use(cors({origin:"http://localhost:5173",credentials:true}));
//parse cookie to an object and mount it to request object
app.use(cookieParser());
//parse json to js object and mount it to request object
app.use(express.json());
//for form data
app.use(express.urlencoded({extended:true}));


//Test if server is working
app.get('/test',(req,res)=>{
    res.send("<h1>Server is running</h1>");
})

//all routes for authentication and authorisation 
app.use('/auth',authRoutes);



//exposing the server to a port
const PORT=process.env.PORT;
server.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);

    //establishing connection with the database
    require('./DB/connection.js');
})
