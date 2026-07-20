const http = require('http');
const age  = 29;
const server = http.createServer((req,resp)=>{
    resp.setHeader("Content-Type","text/html")
    // resp.write("<h2>Helow</h2>")
    resp.write(`
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ak code</title>
</head>
<body>
    <h2>My name is Ak</h2>
    <h2>`+ age+`</h2>
    <h2>`+ new Date()+`</h2>
</body>
</html>
        `)
    resp.end();
    // process.exit()
})
server.listen(4800)