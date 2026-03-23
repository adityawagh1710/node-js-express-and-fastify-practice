import express, { Request, Response } from 'express'
import UserController from './controllers/UserController'

const router = express.Router();

router.get('/about', (req:Request, res:Response) => {
    res.json({message : "About Page"});
});

router.get('/', UserController.getList)

export { 
    router
 }