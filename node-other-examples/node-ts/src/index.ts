import express, {Request, Response} from 'express';
import router from '../src/routes/route';

const app = express();
const PORT = 4011

app.use('/', router);

app.get("/test", (req:Request, res:Response) => {
    res.json({data : "Test page"});
});

app.listen(PORT, ():void => {
    console.log(`Server is running on port ${PORT}`);
});
