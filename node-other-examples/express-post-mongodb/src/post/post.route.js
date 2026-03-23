import express from 'express';
import { postValidator } from '../validator/postValidator.js';
import { createPost, findPost, updatePost, deletePost, findAllPosts } from './post.controller.js';

const router = express.Router();

router.get('/:postId', findPost); // Get single post
router.get('/', findAllPosts); // Find all posts by pagination
router.post('/', postValidator, createPost); // Create new post
router.put('/:postId', postValidator, updatePost); // Update post 
router.delete('/:postId', deletePost); // Delete post

export default router;