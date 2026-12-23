const musicModel = require('../models/music.model');
const { uploadFile } = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    if (decoded.role !== 'artist') {
        return res.status(403).json({
            message: "You don't have access to create music"
        });
    }

    if (!req.file) {
        return res.status(400).json({
            message: 'An audio file is required'
        });
    }

    const title = req.body.title?.trim();
    if (!title) {
        return res.status(400).json({
            message: 'A title is required'
        });
    }

    try {
        const result = await uploadFile(req.file.buffer, req.file.originalname);
        const music = await musicModel.create({
            url: result.url,
            title,
            artist: decoded._id
        });

        return res.status(201).json({
            message: 'Music created successfully',
            music: {
                id: music._id,
                url: music.url,
                title: music.title,
                artist: music.artist
            }
        });
    } catch (error) {
        console.error('Music upload failed:', error);
        return res.status(500).json({
            message: 'Failed to upload music'
        });
    }
}

module.exports = { createMusic };
