const jwt = require('jsonwebtoken')

async function authArtist(req,res, next){
    const token = req.cookies.token;
      if(!token){ return res.status(401).json({message:"Unauthorised"})}
      try{
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      if(decoded.role!=='artist'){ return res.status(403).json({message:"Forbidden! You do not have access to create an album"})}

      req.user= decoded;
      next()
    }
      catch(err){
        console.log(err)
        return res.status(401).json({message:"Unauthorised"})
      }
}

async function authUser(req,res,next){
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({message:"Unauthorised"})
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }
    catch(err){
        console.log(err)
        return res.status(401).json("Unauthorised")
    }
    
}

module.exports = {authArtist, authUser}