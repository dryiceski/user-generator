import express from "express";
import connectMongoDB from "./db/db.js";
import { makeLog } from "./middlewares/apiLogger.js";
import { isIdValid } from "./middlewares/valid-id-check.js";
import router from "./routes/users.js";

const myPort = 8000

const app = express()

connectMongoDB();

// body parsing middleware
app.use(express.json({ inflate: true }), express.urlencoded({ extended: true }))

//logging middleware
app.use(makeLog())

//valid id check middle
app.use("/api/users/:id",isIdValid());


//static routes
app.get("/", (req, res) => {
    res.send("Welcome to USER-GENERATOR")
})

app.use("/api/users",router)
    

app.listen(myPort, () => {
    console.log(`✅Server is listening at http://localhost:${myPort}`)
})


















































// const time = new Date()
// const myServer = http.createServer((req, res) => {
//     // console.log(`👌server connected beautifully`);
//     console.log(req.rawHeaders[1]);
//     const log = {
//         "HOST" : req.rawHeaders[1],
//         "METHOD" : req.method,
//         "Timestamp" : time.toLocaleString()
//     };
//     fs.appendFile(path,
//         JSON.stringify(log) + "\n",
//         (err) => {
//         if(err)console.log(`Error: `,err);   
//     })
    
//     res.end("hello from server")
// })

// myServer.listen(myPort, () => {
//     console.log(`✅Server is listening at http://localhost:${myPort}`);
    
// })

