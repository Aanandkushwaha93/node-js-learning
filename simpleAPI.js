const http = require('http');
const data = [
    {
        name: 'ak',
        email: 'ak@gmail.com',
        phone: 8323233232
    },
    {
        name: 'rovin',
        email: 'rovin@gmail.com',
        phone: 38945394598
    },
    {
        name: 'vick',
        email: 'vick@gmail.com',
        phone: 8323233232
    }
];
http.createServer((req, resp) => {
    resp.setHeader('Content-Type', 'application/json')
    resp.write(JSON.stringify(data));
    resp.end()
}).listen(6100) 