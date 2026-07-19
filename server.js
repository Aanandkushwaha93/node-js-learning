const http = require('http');
http.createServer((req,resp)=>{
    resp.write("<h1>hello my name is ak</h1>")
    resp.end('HELLO jhvc')
}).listen(4800)