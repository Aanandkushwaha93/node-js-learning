const queryString = require('querystring');
function userFormData(req, resp) {
    const dataBody = [];
    req.on('data', (chunk) => {
        dataBody.push(chunk);
    });
    req.on('end', () => {
        let rawData = Buffer.concat(dataBody).toString();
        let readableData = queryString.parse(rawData);
        let dataString = 'Hello' + readableData.name + ' your email saved' + readableData.email;
        console.log(dataString);
    })
    resp.write(`
    <h2>You can get data here.</h2>
    `)
}
module.exports = userFormData;
