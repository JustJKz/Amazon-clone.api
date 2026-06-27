const { readUsers } = require("./utils/database")

exports.profile=(req,res)=>{
    const users = readUsers();
    const user = users.find(u=>u.id===req.session.user);
    res.json(user);
}