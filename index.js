import 'dotenv/config';
import app from './server.js';
import connectDB from './config/db.js';




console.log("starting point or main file : ")


// 1. database connection 
// 2. server start 
// 3. next things... 

// --------------------------------------Database--------------------------------
connectDB();





// -------------------------------------_SERVER_-----------------------------------

const port = process.env.PORT || 3000;

// listen the server 
app.listen(port, () => {
    console.log("we are listening on the port ", port);
})