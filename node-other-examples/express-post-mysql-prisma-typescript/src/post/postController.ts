import { Request, Response, NextFunction } from 'express'
import { validationResult } from "express-validator";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Find al posts
export const findAllPosts = async (req:Request, res:Response, next:NextFunction) => {
    try {
        const page = parseInt(req.params.page) || 1; // Default to page 1
        const limit = parseInt(req.params.limit) || 10; // Default to 10 items per page
        const offset = (page - 1) * limit;
        
        const total = await prisma.posts.count();
        const posts = await prisma.posts.findMany({
            skip: offset,
            take: limit,
            orderBy : { postId : 'desc'}
        });

        res.json({
            total,
            page,
            limit,
            totalPages: (total/limit),
            data : posts
        })

    } catch (err) {
        next(err);
    }
}