import fs from "fs";
function makeLog() {
    return (req,res,next) => {
        const date = Date.now()
        const log = `${date} ${req.host} ${req.method} ${req.path}\n`
        fs.appendFile(`./logs.txt`, log, (err) => {
            if (err) console.log(err);
        });
        next();
    }
}


export {makeLog}