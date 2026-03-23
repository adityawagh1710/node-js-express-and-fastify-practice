import {validationResult} from 'express-validator';
import { pool } from "../config/db.js";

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
    const [result] = await pool.query("SELECT * FROM Posts WHERE title = ?", title);
    
    if (result.length === 1) {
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
        const [result] = await pool.query("INSERT INTO Posts set ?", [newPost]);

        if (result.affectedRows === 1) {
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

    const [result] = await pool.query("SELECT * FROM Posts WHERE postId = ?", postId);
    
    if (result.length === 0) {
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

    const postId = req.params.postId;

    const updatePost = {
        title: req.body.title,
        comment : req.body.comment,
        modified : new Date().toISOString()
    }

    try {
        const [result] = await pool.query("UPDATE Posts SET ? WHERE postId = ?", [updatePost, postId]);

        if (result.affectedRows === 1) {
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
        const [result] = await pool.query("DELETE FROM Posts WHERE postId = ?", postId);
    
        if (result.affectedRows === 1) {
            res.json({message: "Post deleted successfully"});
            return;
        }
        
        res.status(404).json({message:"Post not found"});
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
        const offset = (page - 1) * limit;

        const [totalCount] = await pool.query("SELECT count(*) as total FROM Posts");
        const total = totalCount[0].total;

        const [posts] = await pool.query(`SELECT * FROM Posts LIMIT ${limit} OFFSET ${offset}`);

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