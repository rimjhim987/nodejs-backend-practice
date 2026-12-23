const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model');
const cors = require('cors')

const app = express();

app.use(express.json());
app.use(cors());

const upload = multer({storage:multer.memoryStorage()})


app.post('/create-post', upload.single("image"), async (req ,res) => {
    const result  = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption:req.body.caption
    })

    res.status(201).json({
        message: "post created sucessfully",
        post
    })
})

app.get('/posts' , async (req , res ) => {
    const posts = await postModel.find()

    res.status(201).json({
        message:"posts fetch successfully",
        posts
    })
})

app.delete('/posts/:id' , async(req,res) => {
    const post = await postModel.findByIdAndDelete(req.params.id)

    if (!post) {
        return res.status(404).json({
            message: 'Post not found'
        })
    }

    res.status(200).json({
        message: 'Post deleted',
        post
    })
})


module.exports = app  