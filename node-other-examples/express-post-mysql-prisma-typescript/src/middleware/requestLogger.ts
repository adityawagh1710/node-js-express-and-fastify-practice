import express , { Request, Response, NextFunction } from 'express'

export const requestLogger = (req:Request, res:Response, next:NextFunction) => {
    console.log(`${new Date().toDateString()} ${req.method} ${req.url}`)

    next();
}