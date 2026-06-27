const bcrypt = require("bcrypt");
const {v4:uuid} = require("uuid");
const {readUsers,saveUsers} = require("../utils/utils/database");
const { json } = require("body-parser");

exports.register = async(req,res)=>{
    const {nome,email,senha,endereco}=req.body
    const users = readUsers();
    const existe = users.find(u=>u.email===email);

    if(existe){
        
        return res.status(400).json({
            mensagem:"Email ja cadastrado"
        });

    }

const senhaHash = await bcrypt.hash(senha,10);
const novoUsuario={
    id:uuid(),
    


    nome,


    email,


    senha:senhaHash,



    endereco
};

users.push(novoUsuario);
saveUsers(users);
res.status(201).json({
        mensagem:"usuario criado."
    });

}

