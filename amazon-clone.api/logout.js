exports.logout=(req,res)=>{
    req.session.destroy();
    res.json({
        mensagem:"Login realizado"
    });
}