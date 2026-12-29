const musicModel = require('../models/music.model')
const albumModel = require('../models/album.model')
const jwt = require('jsonwebtoken')
const {uploadFile} = require('../services/storage.service')

async function createMusic(req, res) {
  // const token = req.cookies.token;
  // if (!token) return res.status(401).json({ message: "Unauthorised no token" });

  // let decoded;
  // try {
  //   decoded = jwt.verify(token, process.env.JWT_SECRET);
  // } catch (err) {
  //   return res.status(401).json({ message: "Unauthorised token" });
  // }

  // if (decoded.role !== 'artist') {
  //   return res.status(403).json({ message: "Forbidden! You don't have access to create music" });
  // }

  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const { title } = req.body;
  const result = await uploadFile(req.file.buffer.toString('base64'));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Music created successfully",
    music: { id: music._id, uri: music.uri, title: music.title, artist: music.artist },
  });
}

async function createAlbum(req,res){
  // const token = req.cookies.token;
  // if(!token){ return res.status(401).json({message:"Unauthorised"})}
  // try{
  // const decoded = jwt.verify(token, process.env.JWT_SECRET)
  // if(decoded.role!=='artist'){ return res.status(403).json({message:"Forbidden! You do not have access to create an album"})}

  const {title, musics} = req.body;
  const album = await albumModel.create({
    title, artist:req.user.id, musics: musics
  })
  res.status(201).json({message:"Album created successfully", album:{
    id:album._id, title: album.title, artist: album.artist, musics:album.musics
  }})
  // }
  // catch(err){
  //   console.log(err)
  //   return res.status(401).json({message:"Unauthorised"})
  // }
}

async function getAllMusic(req,res){
  
  const musics = await musicModel.find()
  // .skip(1)
  .limit(20).
  populate("artist","username email")
  res.json({message:"Music fetched successfully", musics:musics})
}

async function getAllAlbums(req,res){
  const albums = await albumModel.find().select("title artist").populate("artist","username email")
  res.json({message:"Albums fetched successfully", albums:albums})
}

async function getAlbumById(req,res){
  const id = req.params.albumId
  const album = await albumModel.findById(id).populate("artist","username email").populate("musics")
  return res.json({message:"Album found successfully", album:album})
}

module.exports = {createMusic, createAlbum, getAllMusic, getAllAlbums, getAlbumById}