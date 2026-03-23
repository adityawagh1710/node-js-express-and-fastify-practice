import express, { Request, Response } from 'express'
import dotenv from 'dotenv';
import helmet from 'helmet';
import { postRouter } from './src/post/postRoute'

dotenv.config();

const app = express()
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.use('/api/users', postRouter);
app.get('/', (req:Request, res:Response) => {
    res.json({data : "Ok TS!"});
});

app.listen(PORT, ():void => {
    console.log(`Server is running on port ${PORT}`)
})