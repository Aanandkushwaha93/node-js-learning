function userForm(req,resp){
    resp.write(`
         <form action="/submit" method='post'>
    <h2>Hellow world</h2>
    <input type="text" placeholder="Enter name here." name="name"> </br>
    <input type="text" placeholder="Enter name here." name="email"> </br>
    <button >Submit </button>
    </form>`)
}
module.exports = userForm;
