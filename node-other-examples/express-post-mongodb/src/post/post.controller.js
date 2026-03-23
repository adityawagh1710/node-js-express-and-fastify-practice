import express from 'express';
import { Post } from './post.model.js';
import {validationResult} from 'express-validator';

// Create new post
export const createPost = async (req, res, next) => {
    // Validate request
    const errors = validationResult(req)

    if (errors.isEmpty() === false) {
        res.status(422).json({errors: errors.array()});
        return;
    }    
    
    const { title, comment } = req.body;
    const found = await Post.findOne({ title });

    // Check if already exists
    if (found !== null) {
        const error = new Error('Post with given title already exists');
        error.statusCode = 400;
        
        next(error);
        return;
    }

    // Save post
    try {
        const result = await Post.create({
            title,
            comment
        });

        res.json({id: result._id});
    } catch(err) {
        next(err);
    }
}

// Find single post
export const findPost = async (req, res, next) => {
    const postId = req.params.postId;

    const result = await Post.find(
        {_id : postId},
        {__v:false}
    );

    res.json(result);
}

// Update post
export const updatePost = async (req, res, next) => {
    // Validate request
    const errors = validationResult(req)

    if (errors.isEmpty() === false) {
        res.status(422).json({errors: errors.array()});
        return;
    } 

    const postId = req.params.postId;
    const { title, comment } = req.body;

    try {
        const result = await Post.updateOne(
            {_id: postId},
            {title, comment}
        );
    
        res.status(200).json({message:"Post updated successfully"});
    } catch(err) {
        next(err);
    }    
}

// Delete post
export const deletePost = async (req, res, next) => {
    const postId = req.params.postId;
    
    try {
        const result = await Post.deleteOne({_id : postId});

        if (result.deletedCount) {
            return res.status(200).json({message:"Post deleted successfully"});            
        }

        res.status(404).json({message:"Post not deleted"});
        return;
    } catch(err) {
        next(err);
    }
}

// Find all posts
export const findAllPosts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1; // Default to page 1
        const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page

        const skip = (page - 1) * limit;

        const posts = await Post.find({}, { __v: false })
            .skip(skip)
            .limit(limit)
            .exec();

        const total = await Post.countDocuments();

        res.json({
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            data: posts
        });
    } catch (err) {
        next(err);
    }
}