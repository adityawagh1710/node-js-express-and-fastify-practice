import {Request, Response, NextFunction } from 'express'

export const errorLogger  = (err, req:Request, res:Response, next:NextFunction) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({ message: err.message });
}