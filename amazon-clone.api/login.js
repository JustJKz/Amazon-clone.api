const { readUsers } = require("./utils/database");

exports.login = async(req,res)=>{
    const {email,senha}=req.body;
    const users = readUsers();
    const user = users.find(u=>u===email);
    if(!user){
        return res.status(404).json({
            mensagem:"Usuario não encontrado"
        });

    }

    const ok = await bcrypt.compare(senha,user.senha);
    if(!ok){
        return res.status(401).json({
            mensagem:"senha incorreta"
        });
    }

    req.session.user = user.id;

    res.json({
        mensagem:"Login realizado."

    });
}