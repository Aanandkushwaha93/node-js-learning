// const http = require('http');
// http.createServer((req, resp) => {
//     resp.writeHead(200, { 'content-type': 'text/html' });
//     console.log(req.url)
//     if (req.url == '/') {
//         resp.write(`
//     <form action="/submit" method='post'>
//     <h2>Hellow world</h2>
//     <input type="text" placeholder="Enter name here." name="name"> </br>
//     <input type="text" placeholder="Enter name here." name="email"> </br>
//     <button >Submit </button>
//     </form>
//         `);
//     } else if (req.url == '/submit') {
//         resp.write(`
//             <h2>Data submitted</h2>
//             `)
//     } else {
//         resp.write(`
//             <h2>page not fount</h2>
//             `)
//     }
//     resp.end()
// }).listen(3100)
////////////////////////////////////////////////
const http = require('http');
const fs = require('fs');
const queryString = require('querystring');
http.createServer((req, resp) => {
    fs.readFile('html/form.html', 'utf-8', (error, data) => {
        if (error) {
            resp.writeHead(500, { 'content-type': 'text/plain' });
            resp.end('internal server error')
            return;
        }
        if (req.url == '/') {
            resp.writeHead(200, { 'content-type': 'text/html' });
            resp.write(data)
            resp.end()
            return;
        } else if (req.url == '/submit') {
            let dataBody = [];
            req.on('data', (chunk) => {
                dataBody.push(chunk);
            })
            req.on('end', () => {
                let rawData = Buffer.concat(dataBody).toString();
                let readableData = queryString.parse(rawData)
                console.log(readableData);
                resp.writeHead(200, { 'content-type': 'text/html' });
                resp.write('<h2>Form submitted</h2>')
                resp.end()
            })
            return;
        }
        resp.writeHead(404, { 'content-type': 'text/html' });
        resp.write('<h2>page not found</h2>')
        resp.end()
    })
}).listen(3600)