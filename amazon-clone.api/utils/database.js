const fs = require("fs");

function readUsers(){
    const data = fs.readFileSync("./models/users.json");

    return JSON.parse(data);

}

function saveUsers(users){
    fs.writeFileSync(
        "./models/users.json",
        JSON.stringify(users,null,2)
    );
}

module.exports = {
    readUsers,
    saveUsers
}