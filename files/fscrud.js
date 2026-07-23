var fs = require('fs');
// CREATE FILE
// fs.writeFileSync("files/apple.txt", "I am aanand kushwaha");

// DELETE FILE
// fs.unlinkSync("files/aanandkush.txt")

// READ FILE
// const data = fs.readFileSync('files/apple.txt', 'utf-8');
// console.log(data);

// UPDATE / ADD 
// fs.appendFileSync('files/apple.txt','i commit myself ki me kuch na kuch bada karunga')
const operation = process.argv[2];
const name = process.argv[3];
const content = process.argv[4];
const fullName = "files/" + name + '.txt';

if (operation == 'write') {
    fs.writeFileSync(fullName, content)
} else if (operation == 'read') {
    let data = fs.readFileSync(fullName, 'utf-8');
    console.log(data);
} else if (operation == 'update') {
    fs.appendFileSync(fullName, content)
}else if(operation=='delete'){
    fs.unlinkSync(fullName)
}else{
    console.log("operation not found")
}