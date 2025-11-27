const bcrypt = require("bcryptjs");
const { PrismaClient} = require("@prisma/client");
const prisma = new PrismaClient();
const jwt=require("jsonwebtoken")
const SECRET="clave secreta";

const authService = {
  async register(data) {
    const { nombre, email, password } = data;
    const encriptado = await bcrypt.hash(password, 10);
    const usuario = await prisma.usuario.create({
      data: {
        nombre,
        email,
        password: encriptado
      }
    });
    return usuario;
  },

  async login(data) {
    const {email, password} = data;
    const usuarioEncontrado = prisma.findUnique({
      where: {email}
    }) // select * from where => nombre, email, password => jsjsjsjsjsjsj
    const desencriptada=bycryp.compare(password,usuarioEncontrado.password);
    if(desencriptada){
        return {msj:"credenciales incorrectas"}
    }
    else{
        const token=jwt.sign({
            id:usuarioEncontrado.id,
            email:usuarioEncontrado.email
        },
        SECRET,
        {
            expiresIn:"1"
        })
        return{usuarioEncontrado, token}
    }
}

 
};
module.exports = authService