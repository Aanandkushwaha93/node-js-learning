const http = require('http');
const userForm = require('./userForm');
const userFormData = require('./userFormData');
http.createServer((req, resp) => {
    resp.writeHead(200,{'content-type':'text/html'});
    if(req.url=="/"){
        userForm(req, resp);
    }else if(req.url=="/submit"){
        userFormData(req, resp)
    }
    resp.end()
}).listen(2300);