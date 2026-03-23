import express, {Request, Response} from 'express';

const router = express.Router();

router.get('/home', (req:Request, res:Response) => {
    res.json({ message : "Home page" });
});

router.get('/about', (req:Request, res:Response) => {
    res.json({ message : "About page" });
});

export default router;