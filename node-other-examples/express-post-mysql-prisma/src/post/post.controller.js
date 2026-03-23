import {validationResult} from 'express-validator';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Create new post
export const createPost = async (req, res, next) => {
    // Validate request
    const errors = validationResult(req)

    if (errors.isEmpty() === false) {
        res.status(422).json({errors: errors.array()});
        return;
    }    
    
    const { title, comment } = req.body;

    // Check if already exists
    const result = await prisma.Posts.findUnique({ where : {'title': title}});
    
    if (result !== null) {
        const error = new Error('Post with given title already exists');
        error.statusCode = 400;
        
        next(error);
        return;
    }

    const newPost = {
        title: title,
        comment : comment,
        created : new Date().toISOString()
    }

    // Save post
    try {
        const result = await prisma.Posts.create({ data: newPost });

        if (result !== null) {
            res.json({message: "Post created successfully"});
            return;
        }

        res.status(400).json({message: "Post not created"});
    } catch(err) {
        next(err);
    }
}

// Find single post
export const findPost = async (req, res, next) => {
    const postId = parseInt(req.params.postId);

    const result = await prisma.Posts.findUnique({ where : { postId : postId }});
    
    if (result === null) {
         return res.status(404).json({message :"Post not found"})
    }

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

    const postId = parseInt(req.params.postId);

    const updatePost = {
        title: req.body.title,
        comment : req.body.comment,
        modified : new Date().toISOString()
    }

    try {
        const result = await prisma.Posts.update({
            where : { postId : postId},
            data :  updatePost 
        });

        if (result !== null) {
            res.json({message: "Post updated successfully"});
            return;
        }
    
        res.status(404).json({message:"Post not updated"});
    } catch(err) {
        next(err);
    }    
}

// Delete post
export const deletePost = async (req, res, next) => {
    const postId = parseInt(req.params.postId);
    
    try {
        const result = await prisma.Posts.delete({ where : {postId : postId }});

        if (result !== null) {
            res.json({message: "Post deleted successfully"});
            return;
        }
    } catch(err) {
        res.status(404).json({message:"Post not found"});
    }
}

// Find all posts
export const findAllPosts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1; // Default to page 1
        const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page
        const offset = (page - 1) * limit;

        
        const total = await prisma.Posts.count();
        const posts = await prisma.Posts.findMany({
            skip: offset,
            take: limit,
            orderBy: { postId: 'desc' }
          });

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