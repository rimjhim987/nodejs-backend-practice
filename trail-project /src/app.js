const express = require('express');
const noteModel = require('./models/note.model')

const app = express();
//middelwhere
app.use(express.json())



app.post('/notes' , async (req , res) => {
    const data = req.body
    await noteModel.create({
        title:data.title,
        description : data.description
    })

    res.status(201).json({
        message:"notes created"
    })
})

app.get('/notes' , async (req,res)=> { 
    // find => [{}{}]or [] (alway return array)
    //findOne => {} or null 
    const notes = await noteModel.find()

    res.status(201).json({
        message:"note fetch successfully",
        notes:notes
    })
})


app.delete('/notes/:id' , async (req , res)=>{
    const id = req.params.id

    await noteModel.findOneAndDelete({
        _id:id
    })

    res.status(201).json({
        message:"note is deleted "
    })
})

app.patch('/notes/:id' , async (req , res)=>{
    const id = req.params.id
    const description = req.body.description

    await noteModel.findOneAndUpdate(
        {_id:id},
        {description:description}
    )

    res.status(201).json({
        message:"note is updated   "
    })
})


module.exports = app;