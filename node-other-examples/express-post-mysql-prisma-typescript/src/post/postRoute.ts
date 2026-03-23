import express from 'express'
import { postValidator } from '../validator/postValidator'
import { findAllPosts } from './postController';


const postRouter = express.Router();

postRouter.get('/', findAllPosts); // Find all posts

export { postRouter }