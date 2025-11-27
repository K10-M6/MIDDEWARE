const authService=require('../services/authService')

const authController={
    async register(req,res){
        const usernuevo=await authService.register(req.body)
        res.json({message:"registro realizable",usernuevo})
    },
    async login(req, res){
        const usuarioLogeado=await authService.login(req.body)
        return res.json(usuarioLogeado)
    },
    async prueba(req, res){
        return res.json("Este es el método prueba")
    }
}
module.exports=authController